import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { env } from "./config/env.js";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

import notFound from "./middleware/notFoundMiddleware.js";
import errorHandler from "./middleware/errorMiddleware.js";

const app = express();

// Security Headers
app.use(
    helmet()
);

// CORS
app.use(
    cors({
        origin: env.clientUrl,
        credentials: true
    })
);

// Body Parsing
app.use(
    express.json({
        limit: "1mb"
    })
);

app.use(
    express.urlencoded({
        extended: true,
        limit: "1mb"
    })
);

// Cookie Parsing
app.use(cookieParser());

// Logging
if (env.nodeEnv !== "test") {
    app.use(morgan("dev"));
}

// Rate Limiting
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message:
            "Too many requests. Please try again later."
    }
});

app.use("/api", apiLimiter);

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Smart Task Management API is running",
        environment: env.nodeEnv
    });
});

// API Routes
app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/tasks",
    taskRoutes
);

app.use(
    "/api/dashboard",
    dashboardRoutes
);

app.use(
    "/api/ai",
    aiRoutes
);

// Error Handling
app.use(notFound);

app.use(errorHandler);

export default app;