import { Router } from "express";
import { z } from "zod";
import { supabase } from "../config/supabase.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

const createCategorySchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Category name must contain at least 2 characters.")
        .max(100, "Category name cannot exceed 100 characters."),

    sort_order: z.coerce
        .number()
        .int()
        .min(0)
        .max(999999)
        .default(0),

    is_active: z.coerce.boolean().default(true),
});

const updateCategorySchema = createCategorySchema.partial();

function createSlug(name) {
    return name
        .trim()
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .replace(/-{2,}/g, "-");
}

function normalizeName(name) {
    return name.trim().replace(/\s+/g, " ");
}

//  GET /api/categories
router.get("/", requireAdmin, async (req, res, next) => {
    try {
        const { data, error } = await supabase
            .from("categories")
            .select("*")
            .order("sort_order", { ascending: true })
            .order("name", { ascending: true });

        if (error) throw error;

        res.json({
            categories: data || [],
        });

    } catch (err) {
        next(err);
    }
});


// GET /api/categories/public
router.get("/public", async (req, res, next) => {
    try {
        const { data, error } = await supabase
            .from("categories")
            .select("id,name,slug,sort_order")
            .eq("is_active", true)
            .order("sort_order", { ascending: true })
            .order("name", { ascending: true });

        if (error) throw error;

        res.json({
            categories: data || [],
        });

    } catch (err) {
        next(err);
    }
});



// Create category.
router.post("/", requireAdmin, async (req, res, next) => {
    try {
        const parsed = createCategorySchema.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                message: "Invalid category data.",
                errors: parsed.error.flatten(),
            });
        }

        const name = normalizeName(parsed.data.name);
        const slug = createSlug(name);

        if (!slug) {
            return res.status(400).json({
                message: "Category name cannot produce a valid slug.",
            });
        }

        //Prevent duplicate names even when capitalization differs.
        const { data: existingCategories, error: existingError } = await supabase.from("categories").select("id,name,slug").ilike("name", name);
        if (existingError) throw existingError;

        if (existingCategories?.length) {
            return res.status(409).json({
                message: "A category with this name already exists.",
                category: existingCategories[0],
            });
        }

        //  Handle slug collision.
        const { data: existingSlug, error: slugError } = await supabase
            .from("categories")
            .select("id")
            .eq("slug", slug)
            .maybeSingle();

        if (slugError) throw slugError;

        if (existingSlug) {
            return res.status(409).json({
                message: "A category with this slug already exists.",
            });
        }

        const { data, error } = await supabase
            .from("categories")
            .insert({
                name,
                slug,
                sort_order: parsed.data.sort_order,
                is_active: parsed.data.is_active,
            })
            .select("*")
            .single();

        if (error) {
            if (error.code === "23505") {
                return res.status(409).json({
                    message: "A category with this name or slug already exists.",
                });
            }

            throw error;
        }

        res.status(201).json({
            category: data,
        });

    } catch (err) {
        next(err);
    }
});

// Update category.
router.put("/:id", requireAdmin, async (req, res, next) => {
    try {
        const parsed = updateCategorySchema.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                message: "Invalid category data.",
                errors: parsed.error.flatten(),
            });
        }

        const { data: existing, error: findError } = await supabase
            .from("categories")
            .select("*")
            .eq("id", req.params.id)
            .single();

        if (findError) {
            if (findError.code === "PGRST116") {
                return res.status(404).json({
                    message: "Category not found.",
                });
            }

            throw findError;
        }

        const update = {};

        if (parsed.data.name !== undefined) {
            const name = normalizeName(parsed.data.name);

            const { data: duplicate, error: duplicateError } =
                await supabase
                    .from("categories")
                    .select("id,name")
                    .ilike("name", name)
                    .neq("id", req.params.id);

            if (duplicateError) throw duplicateError;

            if (duplicate?.length) {
                return res.status(409).json({
                    message: "Another category with this name already exists.",
                });
            }

            update.name = name;
            update.slug = createSlug(name);
        }

        if (parsed.data.sort_order !== undefined) {
            update.sort_order = parsed.data.sort_order;
        }

        if (parsed.data.is_active !== undefined) {
            update.is_active = parsed.data.is_active;
        }

        if (!Object.keys(update).length) {
            return res.json({
                category: existing,
            });
        }

        const { data, error } = await supabase
            .from("categories")
            .update(update)
            .eq("id", req.params.id)
            .select("*")
            .single();

        if (error) {
            if (error.code === "23505") {
                return res.status(409).json({
                    message: "A category with this name or slug already exists.",
                });
            }

            throw error;
        }

        if (existing.name !== data.name || existing.slug !== data.slug) {
            const { error: productUpdateError } = await supabase.from("products").update({ category: data.slug, }).eq("category", existing.slug);

            if (productUpdateError) {
                throw productUpdateError;
            }
        }

        res.json({
            category: data,
        });

    } catch (err) {
        next(err);
    }
});


// DELETE /api/categories/:id
router.delete("/:id", requireAdmin, async (req, res, next) => {
    try {
        const { data: category, error: findError } = await supabase
            .from("categories")
            .select("*")
            .eq("id", req.params.id)
            .single();

        if (findError) {
            if (findError.code === "PGRST116") {
                return res.status(404).json({
                    message: "Category not found.",
                });
            }

            throw findError;
        }

        //  Check whether products currently use this category.
        const { count, error: countError } = await supabase
            .from("products")
            .select("id", {
                count: "exact",
                head: true,
            })
            .eq("category", category.slug);

        if (countError) throw countError;


        const { data, error } = await supabase
            .from("categories")
            .update({
                is_active: false,
            })
            .eq("id", req.params.id)
            .select("*")
            .single();

        if (error) throw error;

        res.json({
            message: count > 0
                ? "Category deactivated. Existing products were kept unchanged."
                : "Category deactivated.",
            productCount: count || 0,
            category: data,
        });
    } catch (err) {
        next(err);
    }
});

export default router;