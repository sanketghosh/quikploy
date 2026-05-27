// packages
import "dotenv/config";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

// local modules
import { auth } from "@quikploy/better-auth";
import { globalErrorHandler } from "@/middleware";
import { healthCheckRoutes } from "@/modules/routes";

const app = new Hono();

app.use(logger());
app.use(
  "*",
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "*"], // replace with your origin
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["POST", "GET", "OPTIONS", "PUT", "DELETE", "PATCH"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
);
app.onError(globalErrorHandler);

app
  .on(["POST", "GET"], "/api/auth/**", (c) => {
    return auth.handler(c.req.raw);
  })

  .basePath("/api/v1")
  .route("/health-check", healthCheckRoutes);

export default app;
