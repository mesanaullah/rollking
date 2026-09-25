import { Router } from "express";
import { supabase } from "../config/supabase.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/monthly", requireAdmin, async (req, res, next) => {
    try {
        const { data, error } = await supabase.from("orders").select("status,total,customer_cost,profit,placed_at").order("placed_at", { ascending: true });
        if (error) throw error;

        const months = {};
        for (const order of data || []) {
            if (order.status === "cancelled") continue;
            const key = new Date(order.placed_at).toISOString().slice(0, 7);
            if (!months[key]) months[key] = { month: key, orders: 0, revenue: 0, cost: 0, profit: 0 };
            months[key].orders += 1;
            months[key].revenue += Number(order.total);
            months[key].cost += Number(order.customer_cost);
            months[key].profit += Number(order.profit);
        }

        const result = Object.values(months).map((row) => ({
            ...row,
            revenue: Number(row.revenue.toFixed(2)),
            cost: Number(row.cost.toFixed(2)),
            profit: Number(row.profit.toFixed(2))
        })).sort((a, b) => b.month.localeCompare(a.month));
        
        res.json({
            months: result
        });

    } catch (err) {
        next(err);
    }
});

export default router;
