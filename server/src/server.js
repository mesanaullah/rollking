import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { env } from "./config/env.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import reportRoutes from "./routes/reports.js";
import categoryRoutes from "./routes/categories.js";
import { errorHandler, notFound } from "./middleware/error.js";

const app = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({
    origin: [env.clientUrl, env.adminUrl].filter(Boolean),
    credentials: false
}));

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({
    extended: true,
    limit: "1mb"
}));

app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

const publicLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: true,
    legacyHeaders: false
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false
});

app.get("/health", (req, res) => res.json({ ok: true, service: "rollking-api", time: new Date().toISOString() }));
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/products", publicLimiter, productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", publicLimiter, orderRoutes);
app.use("/api/reports", reportRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(env.port, () => console.log(`Roll King API running on http://localhost:${env.port}`));
