import express from "express";
import cors from "cors";
import authRoutes from "./Routes/authRoutes.js";

const app = express();

const configuredOrigins = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(",")
        .map((origin) => origin.trim())
        .filter(Boolean)
    : ["http://localhost:5173", "http://127.0.0.1:5173"];

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || configuredOrigins.includes(origin)) {
                callback(null, true);
                return;
            }
            callback(new Error(`Origin ${origin} is not allowed by CORS`));
        },
        credentials: true,
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);
app.use(express.json());

app.use("/api/auth", authRoutes);

// health check :
app.get("/", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Campus Community API is running fine !",
    });
});

export default app;
