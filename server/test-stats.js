import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

const start = "2026-09-01T00:00:00.000Z";
const end = "2026-10-01T00:00:00.000Z";

console.log("START TEST");

const result = await supabase
    .from("orders")
    .select("status,total,customer_cost,profit,placed_at")
    .gte("placed_at", start)
    .lt("placed_at", end);

console.log("DATA:");
console.dir(result.data, { depth: null });

console.log("ERROR:");
console.dir(result.error, { depth: null });