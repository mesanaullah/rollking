import bcrypt from "bcryptjs";
import { supabase } from "../src/config/supabase.js";

const email = process.env.SEED_ADMIN_EMAIL || "admin@rollking.in";
const password = process.env.SEED_ADMIN_PASSWORD || "ChangeMe123!";
const name = process.env.SEED_ADMIN_NAME || "Roll King Admin";

const passwordHash = await bcrypt.hash(password, 12);

const { error } = await supabase
    .from("admins")
    .upsert(
        {
            email: email.toLowerCase(),
            password_hash: passwordHash,
            name,
        },
        {
            onConflict: "email",
        }
    );

if (error) throw error;

console.log(`Admin seeded: ${email}`);
console.log("Change the password before production use.");