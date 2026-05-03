import { Context } from "hono";
import { HTTPException } from "hono/http-exception";

export function globalErrorHandler(err: unknown, ctx: Context) {
  console.error(err); // debug log

  if (err instanceof HTTPException) {
    return ctx.json({ message: err.message }, err.status);
  }

  if (err instanceof Error && err.message.includes("Foreign key constraint.")) {
    return ctx.json(
      {
        message: "Cannot delete: item has associated records.",
      },
      400
    );
  }

  return ctx.json({ message: "Internal Server Error." }, 500);
}
