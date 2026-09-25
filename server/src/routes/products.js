import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { supabase } from "../config/supabase.js";
import cloudinary from "../config/cloudinary.js";
import { requireAdmin } from "../middleware/auth.js";
import { env } from "../config/env.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => cb(null, /^image\/(jpeg|png|webp|jpg|gif)$/i.test(file.mimetype)) });

const productSchema = z.object({
    name: z.string().min(2).max(120),
    // slug: z.string().min(2).max(140).regex(/^[a-z0-9-]+$/),
    description: z.string().max(500).optional().nullable(),
    category: z.string().min(2).max(50),
    categories: z.array(z.string()).default([]),
    price: z.coerce.number().nonnegative(),
    cost_price: z.coerce.number().nonnegative().default(0),
    is_active: z.preprocess(
        (value) => {
            if (typeof value === "boolean") return value;
            if (typeof value === "string") {
                const normalized = value.trim().toLowerCase();

                if (normalized === "true") return true;
                if (normalized === "false") return false;
            }

            return value;
        },

        z.boolean().default(true)
    ),
    sort_order: z.coerce.number().int().default(0),
});

function slugify(value) {
    return String(value || "")
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .replace(/-{2,}/g, "-");
}

async function generateUniqueSlug(baseSlug, excludeId = null) {
    const cleanBase = slugify(baseSlug);

    if (!cleanBase) {
        const error = new Error("Unable to generate a valid slug from the product name.");
        error.status = 400;
        throw error;
    }

    let candidate = cleanBase;
    let counter = 2;

    while (true) {
        let query = supabase
            .from("products")
            .select("id")
            .eq("slug", candidate)
            .limit(1);

        if (excludeId) {
            query = query.neq("id", excludeId);
        }

        const { data, error } = await query.maybeSingle();
        if (error) {
            throw error;
        }

        if (!data) {
            return candidate;
        }

        candidate = `${cleanBase}-${counter}`;
        counter += 1;
    }
}

function uploadBuffer(buffer) {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: env.cloudinary.folder, resource_type: "image" }, (error, result) => error ? reject(error) : resolve(result));
        stream.end(buffer);
    });
}

router.get("/public", async (req, res, next) => {
    try {
        const { data, error } = await supabase.from("products").select("id,slug,name,description,category,categories,price,image_url,is_active,sort_order").eq("is_active", true).order("sort_order", { ascending: true }).order("name", { ascending: true });
        if (error) throw error;

        res.json({
            products: data || []
        });

    } catch (err) {
        next(err);
    }
});

router.get("/", requireAdmin, async (req, res, next) => {
    try {
        const { data, error } = await supabase.from("products").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
        if (error) throw error;

        res.json({
            products: data || []
        });

    } catch (err) {
        next(err);
    }
});

// router.post("/", requireAdmin, upload.single("image"), async (req, res, next) => {
//     try {
//         const body = {
//             ...req.body,
//             categories: req.body.categories ? JSON.parse(req.body.categories) : []
//         };

//         const parsed = productSchema.safeParse(body);
//         if (!parsed.success) return res.status(400).json({
//             message: "Invalid product data.",
//             errors: parsed.error.flatten()
//         });

//         let image_url = null;
//         let cloudinary_public_id = null;
//         if (req.file) {
//             const uploaded = await uploadBuffer(req.file.buffer);
//             image_url = uploaded.secure_url;
//             cloudinary_public_id = uploaded.public_id;
//         }

//         const { data, error } = await supabase.from("products").insert({
//             ...parsed.data,
//             image_url,
//             cloudinary_public_id
//         }).select("*").single();

//         if (error) throw error;
//         res.status(201).json({
//             product: data
//         });

//     } catch (err) {
//         next(err);
//     }
// });

router.post("/", requireAdmin, upload.single("image"), async (req, res, next) => {
    try {
        let categories = [];

        try {
            categories = req.body.categories
                ? JSON.parse(req.body.categories)
                : [];
        } catch {
            const error = new Error("Invalid categories format.");
            error.status = 400;
            throw error;
        }

        const body = {
            ...req.body,
            categories,
        };

        const parsed = productSchema.safeParse(body);

        if (!parsed.success) {
            return res.status(400).json({
                message: "Invalid product data.",
                errors: parsed.error.flatten(),
            });
        }

        const slug = await generateUniqueSlug(parsed.data.name);

        let image_url = null;
        let cloudinary_public_id = null;

        if (req.file) {
            const uploaded = await uploadBuffer(req.file.buffer);

            image_url = uploaded.secure_url;
            cloudinary_public_id = uploaded.public_id;
        }

        const productPayload = {
            ...parsed.data,
            slug,
            image_url,
            cloudinary_public_id,
        };

        const { data, error } = await supabase
            .from("products")
            .insert(productPayload)
            .select("*")
            .single();

        if (error) {
            /*
             * PostgreSQL unique violation.
             * This protects against a race condition where
             * another request created the same slug between
             * our availability check and INSERT.
             */
            if (error.code === "23505") {
                if (cloudinary_public_id) {
                    await cloudinary.uploader.destroy(
                        cloudinary_public_id,
                        { resource_type: "image" }
                    );
                }

                const retrySlug = await generateUniqueSlug(parsed.data.name);

                const retryPayload = {
                    ...parsed.data,
                    slug: retrySlug,
                    image_url,
                    cloudinary_public_id,
                };

                const retry = await supabase
                    .from("products")
                    .insert(retryPayload)
                    .select("*")
                    .single();

                if (retry.error) {
                    throw retry.error;
                }

                return res.status(201).json({
                    product: retry.data,
                });
            }

            if (cloudinary_public_id) {
                await cloudinary.uploader.destroy(
                    cloudinary_public_id,
                    { resource_type: "image" }
                );
            }

            throw error;
        }

        return res.status(201).json({
            product: data,
        });
    } catch (err) {
        next(err);
    }
});

// router.put("/:id", requireAdmin, upload.single("image"), async (req, res, next) => {
//     try {
//         const { data: existing, error: findError } = await supabase.from("products").select("*").eq("id", req.params.id).single();
//         if (findError) throw findError;

//         const body = {
//             ...req.body,
//             categories: req.body.categories ? JSON.parse(req.body.categories) : existing.categories || []
//         };

//         const parsed = productSchema.partial().safeParse(body);
//         if (!parsed.success) return res.status(400).json({
//             message: "Invalid product data.",
//             errors: parsed.error.flatten()
//         });

//         const update = { ...parsed.data };
//         if (req.file) {
//             const uploaded = await uploadBuffer(req.file.buffer);
//             update.image_url = uploaded.secure_url;
//             update.cloudinary_public_id = uploaded.public_id;
//             if (existing.cloudinary_public_id) {
//                 await cloudinary.uploader.destroy(existing.cloudinary_public_id, { resource_type: "image" });
//             }
//         }

//         const { data, error } = await supabase.from("products").update(update).eq("id", req.params.id).select("*").single();
//         if (error) throw error;
//         res.json({
//             product: data
//         });

//     } catch (err) {
//         next(err);
//     }
// });

router.put("/:id", requireAdmin, upload.single("image"), async (req, res, next) => {
    let uploadedPublicId = null;

    try {
        const { data: existing, error: findError } = await supabase
            .from("products")
            .select("*")
            .eq("id", req.params.id)
            .maybeSingle();

        if (findError) {
            throw findError;
        }

        if (!existing) {
            return res.status(404).json({
                message: "Product not found.",
            });
        }

        let categories = existing.categories || [];

        if (req.body.categories !== undefined) {
            try {
                categories = req.body.categories
                    ? JSON.parse(req.body.categories)
                    : [];
            } catch {
                const error = new Error("Invalid categories format.");
                error.status = 400;
                throw error;
            }
        }

        const body = {
            ...req.body,
            categories,
        };

        const parsed = productSchema.partial().safeParse(body);

        if (!parsed.success) {
            return res.status(400).json({
                message: "Invalid product data.",
                errors: parsed.error.flatten(),
            });
        }

        const update = {
            ...parsed.data,
        };

        /*
         * IMPORTANT:
         * Existing products keep their current slug.
         *
         * Only generate a slug if an old product doesn't have one.
         */
        if (!existing.slug) {
            const nameForSlug = parsed.data.name || existing.name;

            update.slug = await generateUniqueSlug(nameForSlug);
        }

        if (req.file) {
            const uploaded = await uploadBuffer(req.file.buffer);

            uploadedPublicId = uploaded.public_id;

            update.image_url = uploaded.secure_url;
            update.cloudinary_public_id = uploaded.public_id;
        }

        const { data, error } = await supabase
            .from("products")
            .update(update)
            .eq("id", req.params.id)
            .select("*")
            .single();

        if (error) {
            if (uploadedPublicId) {
                await cloudinary.uploader.destroy(
                    uploadedPublicId,
                    { resource_type: "image" }
                );
            }

            if (error.code === "23505") {
                const conflictError = new Error(
                    "A product with this slug already exists."
                );

                conflictError.status = 409;

                throw conflictError;
            }

            throw error;
        }

        /*
         * Delete old Cloudinary image only after
         * the database update succeeded.
         */
        if (
            req.file &&
            existing.cloudinary_public_id &&
            existing.cloudinary_public_id !== uploadedPublicId
        ) {
            await cloudinary.uploader.destroy(
                existing.cloudinary_public_id,
                { resource_type: "image" }
            );
        }

        return res.json({
            product: data,
        });
    } catch (err) {
        next(err);
    }
});

router.delete("/:id", requireAdmin, async (req, res, next) => {
    try {
        const { data: existing, error: findError } = await supabase.from("products").select("cloudinary_public_id").eq("id", req.params.id).single();
        if (findError) throw findError;
        const { error } = await supabase.from("products").delete().eq("id", req.params.id);

        if (error) throw error;
        if (existing.cloudinary_public_id) await cloudinary.uploader.destroy(existing.cloudinary_public_id, { resource_type: "image" });
        res.json({
            message: "Product deleted."
        });

    } catch (err) {
        next(err);
    }
});

export default router;
