import { prisma } from "@quikploy/database";
import { Context, Hono } from "hono";

const healthCheckRoutes = new Hono();

healthCheckRoutes.get("/", async (ctx: Context) => {
  return ctx.json(
    {
      success: true,
      message:
        "Hello, from health-check route! Everything looks fine and healthy.",
    },
    200
  );
});

export default healthCheckRoutes;
