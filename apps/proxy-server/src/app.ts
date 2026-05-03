// packages
import "dotenv/config";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { globalErrorHandler } from "./middleware/global-error-handler";

// local modules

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

app.basePath("/api/v1");

export default app;
