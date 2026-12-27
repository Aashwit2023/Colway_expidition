import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import mediaRoutes from "./routes/mediaRoutes.js";
import connectDB from "./config/db.js";
import { verifyMailer } from "./config/mail.js";

const app = express();

const buildAllowedOrigins = () => {
  const configured = (process.env.FRONTEND_URL || "")
    .split(",")
    .map((url) => url.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  const origins = new Set([
    "http://localhost:5173",
    "http://localhost:4173",
    ...configured,
  ]);

  for (const origin of configured) {
    try {
      const parsed = new URL(origin);
      if (parsed.hostname.startsWith("www.")) {
        origins.add(`${parsed.protocol}//${parsed.hostname.slice(4)}${parsed.port ? `:${parsed.port}` : ""}`);
      } else if (parsed.hostname !== "localhost" && !/^\d+\.\d+\.\d+\.\d+$/.test(parsed.hostname)) {
        origins.add(`${parsed.protocol}//www.${parsed.hostname}${parsed.port ? `:${parsed.port}` : ""}`);
      }
    } catch {
      // Ignore malformed URL entries
    }
  }

  return origins;
};

const allowedOrigins = buildAllowedOrigins();

app.use(express.json({ limit: "1mb" }));
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalizedOrigin = origin.replace(/\/+$/, "");
      if (allowedOrigins.has(normalizedOrigin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

// Health check routes for cloud hosting & uptime monitors
app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", service: "colway-expedition-backend" });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// Mount routers
app.use("/api/auth", authRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/media", mediaRoutes);

// JSON 404 fallback
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

// Global JSON error handler
app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err.message);
  const status = err.message?.startsWith("CORS blocked") ? 403 : err.status || 500;
  res.status(status).json({
    message: status === 500 ? "Internal Server Error" : err.message,
  });
});

const port = process.env.PORT || 3000;
const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Colway Expedition backend listening on port ${port}`);
    verifyMailer();
  });
};

startServer();
