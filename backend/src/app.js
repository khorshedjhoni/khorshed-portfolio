import express from "express";
import cors from "cors";
import helmet from "helmet";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const currentDir = path.dirname(fileURLToPath(import.meta.url));

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    // Allow server-to-server and local tools that do not send an Origin header.
    if (!origin || env.clientOrigins.includes(origin)) return callback(null, true);
    return callback(Object.assign(new Error("Origin is not allowed by CORS."), { statusCode: 403 }));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));
app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.resolve(currentDir, "../public"), { index: false, dotfiles: "deny" }));

app.get("/", (req, res) => {
  res.status(200).json({ message: "Portfolio API is running.", health: "/api/health" });
});
app.use("/api/health", healthRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/resume", resumeRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
