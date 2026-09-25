import "dotenv/config";

const required = ["SUPABASE_URL", "SUPABASE_SECRET_KEY", "ADMIN_JWT_SECRET", "CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"];
for (const key of required) {
    if (!process.env[key]) console.warn(`[env] Missing ${key}`);
}

export const env = {
    port: Number(process.env.PORT || 5000),
    clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
    adminUrl: process.env.ADMIN_URL || "http://localhost:5174",
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseServiceRoleKey: process.env.SUPABASE_SECRET_KEY,
    jwtSecret: process.env.ADMIN_JWT_SECRET,
    jwtExpiresIn: process.env.ADMIN_JWT_EXPIRES_IN || "8h",
    cloudinary: {
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
        apiSecret: process.env.CLOUDINARY_API_SECRET,
        folder: process.env.CLOUDINARY_FOLDER || "rollking",
    },
    deliveryCharge: Number(process.env.DELIVERY_CHARGE || 29.99),
    freeDeliveryThreshold: Number(process.env.FREE_DELIVERY_THRESHOLD || 299),
};
