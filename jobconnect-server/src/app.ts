import express, {RequestHandler, Request, Response, NextFunction} from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import {envConfig} from "#/utils/config/envConfig.ts";

const app = express();

// basic configurations
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());
app.use(helmet());

// cors configurations
app.use(
    cors({
        origin: process.env.CORS_ORIGIN?.split(",") || "http://locahost:5173",
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    }),
);

app.get("/", (req, res) => {
    res.send("Welcome to basecampy");
});


// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Route not found",
    });
});

// Global error handler
app.use(function (err, req, res, next) {
    res.status(500).json({ status: "error",
                    message: err.message || "internal server error",
    ...(envConfig.node_env === "development" && {stack: err.stack})
    });
} as express.ErrorRequestHandler);



export default app;