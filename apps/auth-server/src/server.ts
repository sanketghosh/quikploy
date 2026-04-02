import "dotenv/config";
import { serve } from "@hono/node-server";
import app from "@/app";
import { ProcessEnv } from "@/schemas/env-schema";

// simple logger
const log = (message: string) => {
  console.log(`[${new Date().toISOString()}] ${message}`);
};

if (!ProcessEnv.PORT) {
  log("Missing required environment variable: PORT");
  process.exit(1);
}

const server = serve({
  fetch: app.fetch,
  hostname: "0.0.0.0",
  port: ProcessEnv.PORT,
});

log(`[AUTH SERVER] is running on http://localhost:${ProcessEnv.PORT}`);
log(
  `To get the auth docs visit: http://localhost:${ProcessEnv.PORT}/api/auth/reference`
);
/* log(
  `Access db tables for developers: http://localhost:${ProcessEnv.PORT}/api/auth/reference`
); */

// graceful shutdown
process.on("SIGINT", () => {
  server.close();
  process.exit(0);
});
process.on("SIGTERM", () => {
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});
