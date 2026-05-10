// packages
import "dotenv/config";
import dotenv from "dotenv";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { globalErrorHandler } from "@/middleware/global-error-handler";
import { prisma } from "@quikploy/database";
import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import mime from "mime-types";

dotenv.config({
  path: ".env",
});

const s3 = new S3Client({
  endpoint: process.env.RUSTFS_ENDPOINT!,
  region: "auto",
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.RUSTFS_ACCESS_KEY!,
    secretAccessKey: process.env.RUSTFS_SECRET_KEY!,
  },
});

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
  }),
);

app.get("/*", async (c) => {
  const host = c.req.header("host");
  if (!host) {
    return c.text("Bad Request", 400);
  }

  let subdomain = "";
  if (host.includes(".localhost")) {
    subdomain = host.split(".localhost")[0];
  } else {
    subdomain = host.split(":")[0];
  }

  const project = await prisma.project.findFirst({
    where: {
      OR: [{ subdomain: subdomain }, { customDomain: subdomain }],
    },
    include: {
      deployments: {
        where: { deploymentStatus: "READY" },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!project) {
    return c.text("Project not found", 404);
  }

  const deployment = project.deployments[0];
  if (!deployment) {
    return c.text("No ready deployments found", 404);
  }

  let path = c.req.path;
  if (path === "/") {
    path = "/index.html";
  }

  // remove leading slash
  const keyPath = path.replace(/^\//, "");

  const key = `deployments/${project.id}/${deployment.id}/${keyPath}`;

  try {
    const s3Object = await s3.send(
      new GetObjectCommand({
        Bucket: process.env.BUCKET_NAME!,
        Key: key,
      }),
    );

    const contentType =
      s3Object.ContentType ||
      mime.lookup(keyPath) ||
      "application/octet-stream";
    c.header("Content-Type", contentType);

    // Using any as Honos return type inference with streams is tricky sometimes
    return new Response(s3Object.Body as any, {
      headers: {
        "Content-Type": contentType,
      },
    });
  } catch (err: any) {
    if (err.name === "NoSuchKey") {
      // try fallback to index.html for SPA routing if it doesn't have an extension
      if (!path.includes(".")) {
        try {
          const fallbackKey = `deployments/${project.id}/${deployment.id}/index.html`;
          const s3Object = await s3.send(
            new GetObjectCommand({
              Bucket: process.env.BUCKET_NAME!,
              Key: fallbackKey,
            }),
          );
          c.header("Content-Type", "text/html");
          return new Response(s3Object.Body as any, {
            headers: {
              "Content-Type": "text/html",
            },
          });
        } catch (fallbackErr: any) {
          return c.text("Not Found", 404);
        }
      }
      return c.text("Not Found", 404);
    }
    console.error(err);
    return c.text("Internal Server Error", 500);
  }
});

export default app;
