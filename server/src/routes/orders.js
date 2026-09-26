import { Router } from "express";
import { z } from "zod";
import { supabase } from "../config/supabase.js";
import { env } from "../config/env.js";
import { requireAdmin } from "../middleware/auth.js";
import { generateOrderId, normalizePhone, roundMoney } from "../utils/order.js";

const router = Router();

const createSchema = z.object({
    customer: z.object({
        fullName: z.string().min(2).max(120),
        phone: z.string().min(10).max(15),
        locality: z.string().min(2).max(100),
        address: z.string().max(500).optional().default(""),
        deliveryType: z.enum(["home", "pickup"]).default("home"),
        instructions: z.string().max(200).optional().default(""),
        location: z.object({
            latitude: z.number().finite().min(-90).max(90),
            longitude: z.number().finite().min(-180).max(180),
            accuracy: z.number().finite().nonnegative().max(100000).nullable().optional(),
        }).nullable().optional(),
        latitude: z.number().finite().min(-90).max(90).nullable().optional(),
        longitude: z.number().finite().min(-180).max(180).nullable().optional(),
        locationAccuracy: z.number().finite().nonnegative().max(100000).nullable().optional(),
    }),
    items: z.array(z.object({ id: z.string().uuid(), quantity: z.number().int().min(1).max(50) })).min(1),
    paymentMethod: z.literal("COD").default("COD"),
});

const statusSchema = z.object({
    status: z.enum(["placed", "preparing", "out-for-delivery", "delivered", "cancelled"]),
    note: z.string().max(300).optional().default(""),
});

async function buildOrderPayload(input) {
    const parsed = createSchema.safeParse(input);
    if (!parsed.success) {
        const error = new Error("Invalid order data.");
        error.status = 400;
        throw error;
    }

    const customer = parsed.data.customer;
    const location = customer.location ?? (
        customer.latitude !== undefined && customer.longitude !== undefined
            ? {
                latitude: customer.latitude,
                longitude: customer.longitude,
                accuracy: customer.locationAccuracy ?? undefined,
            }
            : null
    );

    const phone = normalizePhone(customer.phone);
    if (!/^[6-9]\d{9}$/.test(phone)) {
        const error = new Error("Enter a valid 10-digit Indian mobile number.");
        error.status = 400;
        throw error;
    }

    if (parsed.data.customer.deliveryType === "home" && !parsed.data.customer.address.trim()) {
        const error = new Error("Delivery address is required for home delivery.");
        error.status = 400;
        throw error;
    }

    const ids = parsed.data.items.map((item) => item.id);
    const { data: products, error } = await supabase.from("products").select("id,name,image_url,price,cost_price,is_active").in("id", ids);
    if (error) throw error;

    const map = new Map((products || []).map((p) => [p.id, p]));
    const items = [];
    let subtotal = 0;
    let customerCost = 0;

    for (const requested of parsed.data.items) {
        const product = map.get(requested.id);
        if (!product || !product.is_active) {
            const err = new Error("One or more selected items are no longer available.");
            err.status = 400;
            throw err;
        }

        const lineTotal = roundMoney(Number(product.price) * requested.quantity);
        subtotal += lineTotal;
        customerCost += Number(product.cost_price || 0) * requested.quantity;
        items.push({ product_id: product.id, product_name: product.name, image_url: product.image_url, unit_price: Number(product.price), unit_cost: Number(product.cost_price || 0), quantity: requested.quantity, line_total: lineTotal });
    }

    const deliveryCharge = parsed.data.customer.deliveryType === "pickup" || subtotal >= env.freeDeliveryThreshold ? 0 : env.deliveryCharge;
    const total = roundMoney(subtotal + deliveryCharge);
    const profit = roundMoney(total - customerCost);

    return {
        parsed: parsed.data,
        phone,
        location,
        items,
        subtotal: roundMoney(subtotal),
        deliveryCharge,
        discount: 0,
        total,
        customerCost: roundMoney(customerCost),
        profit,
    };
}

router.post("/", async (req, res, next) => {
    try {
        const built = await buildOrderPayload(req.body);
        let orderId = generateOrderId();
        let inserted = null;

        for (let attempt = 0; attempt < 5; attempt += 1) {
            const { data, error } = await supabase.from("orders").insert({
                order_id: orderId, customer_name: built.parsed.customer.fullName.trim(),
                phone: built.phone,
                locality: built.parsed.customer.locality.trim(),
                address: built.parsed.customer.address?.trim() || null,
                delivery_type: built.parsed.customer.deliveryType,
                instructions: built.parsed.customer.instructions?.trim() || null,
                latitude: built.location?.latitude ?? null,
                longitude: built.location?.longitude ?? null,
                location_accuracy: built.location?.accuracy ?? null,
                payment_method: "COD",
                status: "placed",
                subtotal: built.subtotal,
                delivery_charge: built.deliveryCharge,
                discount: built.discount,
                total: built.total,
                customer_cost: built.customerCost,
                profit: built.profit
            }).select("*").single();

            if (!error) {
                inserted = data; break;
            }
            if (error.code !== "23505") throw error;
            orderId = generateOrderId();
        }

        if (!inserted) throw new Error("Could not create a unique order ID.");

        const { error: itemError } = await supabase.from("order_items").insert(built.items.map((item) => ({
            ...item,
            order_id: inserted.id
        })));

        if (itemError) throw itemError;

        const { error: historyError } = await supabase.from("order_status_history").insert({
            order_id: inserted.id,
            status: "placed",
            note: "Order placed by customer."
        });

        if (historyError) throw historyError;

        res.status(201).json({
            order: {
                ...inserted,
                items: built.items
            }
        });

    } catch (err) {
        next(err);
    }
});

router.get("/track", async (req, res, next) => {
    try {
        const orderId = String(req.query.orderId || "").trim();
        const phone = String(req.query.phone || "").trim();

        if (!orderId && !phone) {
            return res.status(400).json({
                message: "Order ID or mobile number is required.",
            });
        }

        if (phone && !/^[6-9]\d{9}$/.test(phone)) {
            return res.status(400).json({
                message: "Enter a valid 10-digit mobile number.",
            });
        }

        // Never expose the customer's private GPS coordinates through the
        // public tracking endpoint. Pinned coordinates are admin-only data.
        const orderSelect = `
            order_id,
            status,
            placed_at,
            updated_at,
            delivered_at,
            customer_name,
            locality,
            address,
            delivery_type,
            instructions,
            payment_method,
            subtotal,
            delivery_charge,
            discount,
            total,
            order_items (
                id,
                product_name,
                image_url,
                unit_price,
                quantity,
                line_total
            ),
            order_status_history (
                status,
                note,
                created_at
            )
        `;

        let query = supabase
            .from("orders")
            .select(orderSelect);

        if (orderId) query = query.eq("order_id", orderId);
        if (phone) query = query.eq("phone", phone);

        const { data, error } = await query;
        if (error) throw error;

        if (!data || data.length === 0) {
            return res.status(404).json({
                message: "No matching order found.",
            });
        }

        // Order ID -> one order.
        if (orderId) {
            return res.json({ order: data[0] });
        }

        // Phone only -> latest order.
        const order = [...data].sort(
            (a, b) => new Date(b.placed_at) - new Date(a.placed_at)
        )[0];

        return res.json({ order });
    } catch (err) {
        next(err);
    }
});

router.get("/public/:orderId", async (req, res, next) => {
    try {
        const { data: order, error } = await supabase.from("orders").select("order_id,status,placed_at,updated_at,delivered_at").eq("order_id", req.params.orderId).maybeSingle();
        if (error) throw error;
        if (!order) return res.status(404).json({ message: "Order not found." });
        res.json({
            order
        });

    } catch (err) {
        next(err);
    }
});

router.get("/admin", requireAdmin, async (req, res, next) => {
    try {
        const page = Math.max(1, Number(req.query.page || 1));
        const limit = Math.min(100, Math.max(1, Number(req.query.limit || 25)));
        const date = String(req.query.date || "").trim();

        const from = (page - 1) * limit;
        const to = from + limit - 1;

        let query = supabase
            .from("orders")
            .select("*", { count: "exact" })
            .order("placed_at", { ascending: false });

        if (date) {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
                return res.status(400).json({
                    message: "Valid date is required in YYYY-MM-DD format.",
                });
            }

            const start = new Date(`${date}T00:00:00+05:30`);
            const end = new Date(start);
            end.setUTCDate(end.getUTCDate() + 1);
            query = query.gte("placed_at", start.toISOString()).lt("placed_at", end.toISOString());
        }

        const { data, error, count } = await query.range(from, to);

        if (error) throw error;
        res.json({
            orders: data || [],
            page,
            limit,
            total: count || 0,
            date: date || null,
        });

    } catch (err) {
        next(err);
    }
});


router.get("/admin/stats", requireAdmin, async (req, res, next) => {
    try {
        const month = String(req.query.month || "").trim();

        if (!/^\d{4}-\d{2}$/.test(month)) {
            return res.status(400).json({
                message: "Valid month is required in YYYY-MM format.",
            });
        }

        const [year, monthNumber] = month.split("-").map(Number);
        const start = new Date(
            Date.UTC(year, monthNumber - 1, 1)
        ).toISOString();

        const end = new Date(Date.UTC(year, monthNumber, 1)).toISOString();
        const { data: orders, error } = await supabase
            .from("orders")
            .select("status,total,customer_cost,profit,placed_at")
            .gte("placed_at", start)
            .lt("placed_at", end);

        if (error) {
            throw error;
        }

        const rows = orders || [];
        const validOrders = rows.filter(
            (order) => order.status !== "cancelled"
        );

        const stats = {
            orderCount: validOrders.length,
            revenue: roundMoney(validOrders.reduce((sum, order) => sum + Number(order.total || 0), 0)),
            cost: roundMoney(validOrders.reduce((sum, order) => sum + Number(order.customer_cost || 0), 0)),
            profit: roundMoney(validOrders.reduce((sum, order) => sum + Number(order.profit || 0), 0)),

            cancelledOrders: rows.filter((order) => order.status === "cancelled").length,
            statusCounts: rows.reduce((acc, order) => {
                const status = order.status || "placed";

                acc[status] = (acc[status] || 0) + 1;
                return acc;

            }, {}),
        };

        return res.json({
            stats: {
                month,
                ...stats,
            },
        });
    } catch (err) {
        next(err);
    }
});

router.get("/admin/:orderId", requireAdmin, async (req, res, next) => {
    try {
        const { data: order, error } = await supabase.from("orders").select("*").eq("order_id", req.params.orderId).single();
        if (error) throw error;

        const [{ data: items, error: itemError }, { data: history, error: historyError }] = await Promise.all([
            supabase.from("order_items").select("*").eq("order_id", order.id).order("created_at"),
            supabase.from("order_status_history").select("*,admins(name,email)").eq("order_id", order.id).order("created_at", { ascending: false }),
        ]);

        if (itemError) throw itemError;
        if (historyError) throw historyError;
        res.json({
            order: {
                ...order,
                items: items || [],
                history: history || []
            }
        });

    } catch (err) {
        next(err);
    }
});

router.patch("/admin/:orderId/status", requireAdmin, async (req, res, next) => {
    try {
        const parsed = statusSchema.safeParse(req.body);
        if (!parsed.success) return res.status(400).json({
            message: "Invalid status."
        });

        const { data: existing, error: findError } = await supabase.from("orders").select("id,status").eq("order_id", req.params.orderId).single();
        if (findError) throw findError;

        const update = {
            status: parsed.data.status
        };
        if (parsed.data.status === "delivered") update.delivered_at = new Date().toISOString();
        if (parsed.data.status !== "delivered") update.delivered_at = null;

        const { data, error } = await supabase.from("orders").update(update).eq("id", existing.id).select("*").single();
        if (error) throw error;

        const { error: historyError } = await supabase.from("order_status_history").insert({
            order_id: existing.id,
            status: parsed.data.status,
            note: parsed.data.note || null,
            changed_by: req.admin.sub
        });

        if (historyError) throw historyError;

        res.json({
            order: data
        });

    } catch (err) {
        next(err);
    }
});

// Delete orders
router.delete("/admin/:id", requireAdmin, async (req, res, next) => {
    try {
        const orderId = String(req.params.id || "").trim();

        if (!orderId) {
            return res.status(400).json({
                message: "Order ID is required."
            });
        }

        const { data: existingOrder, error: findError } = await supabase
            .from("orders")
            .select("id,order_id")
            .eq("order_id", orderId)
            .maybeSingle();

        if (findError) throw findError;

        if (!existingOrder) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        const { error: deleteItemsError } = await supabase
            .from("order_items")
            .delete()
            .eq("order_id", existingOrder.id);

        if (deleteItemsError) throw deleteItemsError;

        const { error: deleteOrderError } = await supabase
            .from("orders")
            .delete()
            .eq("id", existingOrder.id);

        if (deleteOrderError) throw deleteOrderError;

        return res.json({
            message: "Order deleted successfully.",
            orderId: existingOrder.order_id
        });

    } catch (err) {
        next(err);
    }
});


export default router;
