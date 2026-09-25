import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { supabase } from "../config/supabase.js";
import { env } from "../config/env.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });

router.post("/login", async (req, res, next) => {
    try {
        const parsed = loginSchema.safeParse(req.body);
        
        if (!parsed.success) return res.status(400).json({
            message: "Valid email and password are required."
        });

        const { email, password } = parsed.data;
        const { data: admin, error } = await supabase.from("admins").select("id,email,name,password_hash").eq("email", email.toLowerCase()).maybeSingle();

        if (error) throw error;
        if (!admin || !(await bcrypt.compare(password, admin.password_hash))) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const token = jwt.sign({
            sub: admin.id,
            email: admin.email,
            name: admin.name,
            role: "admin"
        },
            env.jwtSecret,
            { expiresIn: env.jwtExpiresIn });

        res.json({
            token,
            admin: {
                id: admin.id,
                email: admin.email,
                name: admin.name
            }
        });

    } catch (err) {
        next(err);
    }
});

router.get("/me", requireAdmin, async (req, res, next) => {
    try {
        const { data, error } = await supabase.from("admins").select("id,email,name,created_at").eq("id", req.admin.sub).single();
        if (error) throw error;
        res.json({
            admin: data
        });

    } catch (err) {
        next(err);
    }
});

export default router;
