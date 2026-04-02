// packages
import "dotenv/config";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

// local modules
import { globalErrorHandler } from "@/middleware";
import {
  deployRoutes,
  healthCheckRoutes,
  projectRoutes,
} from "@/modules/routes";

const app = new Hono();

app.use(logger());
app.onError(globalErrorHandler);
app.use(
  "*",
  cors({
    origin: ["http://localhost:5173", "*"],
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["POST", "GET", "OPTIONS", "PUT", "DELETE", "PATCH"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  })
);

app
  .basePath("/api/v1")
  .route("/health-check", healthCheckRoutes)
  .route("/deploy", deployRoutes)
  .route("/projects", projectRoutes);

export default app;
