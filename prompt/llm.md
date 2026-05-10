<Context>
Building a Vercel Clone using all local open source software but just for static sites. We gonna use Docker for running all these things. Like, TS and PNPM Workspaces for the project setup, Hono and Node with TS for server side stuff, Postgresql for database, Redis and BullMQ for queuing, RustFS for file uploading and React with TS in client side.

Here is kind of folder structure.

```
- apps
   - web
   - api-server
   - build-server
   - auth-server
   - proxy-server
- packages
   - better-auth
   - database
   - eslint-config
   - logger
   - queue
   - tailwind-config
   - typescript-config
   - ui
```

```ts
// -> /apps/api-server/src/modules/deploy/deploy.route.ts

import { authSessionMiddleware } from "@/middleware";
import { HonoEnv } from "@/types";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { prisma } from "@quikploy/database";
import {
  DeploymentIdSchema,
  ProjectDeployStatusSchema,
  ProjectIdSchema,
} from "./deploy.schema";
import { NOT_FOUND } from "@/constants/http-status-code";
import { deployQueue } from "@quikploy/queue";

const deployRoutes = new Hono<HonoEnv>();

deployRoutes.post(
  "/:id",
  authSessionMiddleware,
  zValidator("param", ProjectIdSchema),
  async (c) => {
    const user = c.get("user");
    const { id: projectId } = c.req.valid("param");

    console.log(projectId);

    const project = await prisma.project.findUnique({
      where: {
        id: projectId,
        userId: user.id,
      },
    });

    if (!project) {
      return c.json(
        { message: "Project you searching for not found." },
        NOT_FOUND
      );
    }

    const deployment = await prisma.deployment.create({
      data: {
        projectId: projectId,
        deploymentStatus: "QUEUE",
      },
    });

    await deployQueue.add("deploy-job", {
      projectId,
      deploymentId: deployment.id,
      gitRepoURL: project.gitRepoURL,
    });

    return c.json({
      message: "Deploy route has been hit.",
    });
  }
);

deployRoutes.patch(
  "/:id/status",
  zValidator("param", DeploymentIdSchema),
  zValidator("json", ProjectDeployStatusSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const { deploymentStatus } = c.req.valid("json");

    /* console.log("Updating deployment ID:", id);

    const deployment = await prisma.deployment.findUnique({
      where: { id },
    });

    console.log("FOUND DEPLOYMENT:", deployment); */

    await prisma.deployment.update({
      where: { id },
      data: {
        deploymentStatus,
      },
    });

    return c.json({
      message: "Deployment status has been updated.",
    });
  }
);

export default deployRoutes;
```

```ts
// -> /apps/api-server/src/modules/deploy/deploy.schema.ts
import { z } from "zod";
import { DeploymentStatus } from "@quikploy/database";

export const ProjectIdSchema = z.object({
  id: z.cuid("Invalid CUID format"),
});

export const DeploymentIdSchema = z.object({
  id: z.cuid("Invalid deployment ID"),
});

export const ProjectDeployStatusSchema = z.object({
  deploymentStatus: z.enum(DeploymentStatus),
});

export type ProjectIdValue = z.infer<typeof ProjectIdSchema>;
export type ProjectDeployStatusValue = z.infer<
  typeof ProjectDeployStatusSchema
>;
export type DeploymentIdSchemaValue = z.infer<typeof DeploymentIdSchema>;
```

```ts
// -> /apps/api-server/src/modules/project/project.route.ts

// packages
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { generateSlug } from "random-word-slugs";

// local modules
import { HonoEnv } from "@/types";
import {
  BAD_REQUEST,
  CREATED,
  NO_CONTENT,
  NOT_FOUND,
  OK,
} from "@/constants/http-status-code";
import {
  ProjectIdSchema,
  ProjectSchema,
  ProjectSettingsSchema,
} from "@/modules/project/project.schema";
import { prisma } from "@quikploy/database";
import { authSessionMiddleware } from "@/middleware";
import { validateRepository } from "@/utils/validate-repo";

const projectRoutes = new Hono<HonoEnv>();

projectRoutes.use("*", authSessionMiddleware);

projectRoutes.post("/", zValidator("json", ProjectSchema), async (c) => {
  const user = c.get("user");
  const data = await c.req.valid("json");

  const isValidRepo = await validateRepository(data.repo_url);

  if (!isValidRepo) {
    return c.json(
      {
        message:
          "Repository is invalid, private, inaccessible, or does not exist.",
      },
      BAD_REQUEST
    );
  }

  const project = await prisma.project.create({
    data: {
      projectName: data.project_name,
      gitRepoURL: data.repo_url,
      subdomain: generateSlug(),
      customDomain: null,
      userId: user.id,
    },
  });

  return c.json(
    {
      data: project,
      message: "Project has been created.",
    },
    CREATED
  );
});

projectRoutes.get("/", async (c) => {
  const user = c.get("user");

  const projects = await prisma.project.findMany({
    where: {
      userId: user.id,
    },
  });

  return c.json(
    {
      data: projects,
      message: "Projects data has been fetched.",
    },
    OK
  );
});

projectRoutes.get("/:id", zValidator("param", ProjectIdSchema), async (c) => {
  const { id } = await c.req.valid("param");

  const project = await prisma.project.findUnique({
    where: {
      id: id,
    },
  });

  return c.json(
    {
      data: project,
      message: "Project data has been fetched.",
    },
    OK
  );
});

projectRoutes.put(
  "/:id",
  zValidator("param", ProjectIdSchema),
  zValidator("json", ProjectSettingsSchema),
  async (c) => {
    const user = c.get("user");

    const { id } = c.req.valid("param");
    const { customdomain, project_name } = c.req.valid("json");

    // get current project
    const currentProject = await prisma.project.findUnique({
      where: { id },
    });

    if (!currentProject || currentProject.userId !== user.id) {
      return c.json({ message: "Project not found" }, NOT_FOUND);
    }

    if (customdomain && customdomain !== currentProject.customDomain) {
      const existingDomain = await prisma.project.findFirst({
        where: {
          customDomain: customdomain,
        },
      });

      if (existingDomain) {
        return c.json(
          {
            message: "Custom domain already in use.",
          },
          BAD_REQUEST
        );
      }
    }

    const updatedProject = await prisma.project.update({
      where: {
        id,
        // userId: user.id,
      },
      data: {
        customDomain: customdomain,
        projectName: project_name,
      },
    });

    return c.json({
      data: updatedProject,
      message: "Project has been updated.",
    });
  }
);

/* projectRoutes.get(
  "/:id/deployment-status",
  zValidator("param", ProjectIdSchema),
  async (c) => {

  }
); */

projectRoutes.delete(
  "/:id",
  zValidator("param", ProjectIdSchema),
  async (c) => {
    const user = c.get("user");
    const { id } = c.req.valid("param");

    const project = await prisma.project.findFirst({
      where: {
        id,
        userId: user.id,
      },
    });

    if (!project) {
      return c.json(
        {
          message: "Project not found.",
        },
        NOT_FOUND
      );
    }

    await prisma.project.delete({
      where: {
        id,
      },
    });

    return c.json({
      message: "Project has been deleted.",
    });
  }
);

export default projectRoutes;
```

```ts
// -> /apps/api-server/src/modules/project/project.schema.ts

import { z } from "zod";

export const ProjectSchema = z.object({
  repo_url: z.url("Repository URL must be a valid one."),
  project_name: z
    .string()
    .nonempty("Repository name must be filled.")
    .max(30, "Maximum thirty characters allowed."),
});

export const ProjectIdSchema = z.object({
  id: z.cuid("Invalid CUID format"),
});

export const ProjectSettingsSchema = z.object({
  project_name: z
    .string()
    .nonempty("Project name must be filled.")
    .max(30, "Maximum thirty characters allowed."),
  customdomain: z
    .string()
    .nonempty("Custom must be filled.")
    .max(20, "Maximum thirty characters allowed."),
});

export type ProjectValues = z.infer<typeof ProjectSchema>;
export type ProjectIdValue = z.infer<typeof ProjectIdSchema>;
export type ProjectSettingsFormValues = z.infer<typeof ProjectSettingsSchema>;
```

```ts
// -> /apps/build-server/src/index.ts

import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: ".env",
});

import { Worker } from "bullmq";
import Docker from "dockerode";
import IORedis from "ioredis";
import { deploymentStatusUpdate } from "./deployment-status-update";

console.log("@@@DATABASE_URL =", process.env.DATABASE_URL);

const docker = new Docker({
  socketPath: "/home/sanket/.docker/desktop/docker.sock",
});

docker
  .ping()
  .then(() => console.log("docker running"))
  .catch(console.error);

const connection = new IORedis({
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null,
});

const worker = new Worker(
  "deploy-queue",
  async (job) => {
    const { projectId, deploymentId, gitRepoURL } = job.data;

    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("🚀 New Deployment Job");
    console.log("Job ID:", job.id);
    console.log("Project ID:", projectId);
    console.log("Deployment ID:", deploymentId);
    console.log("Git URL:", gitRepoURL);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━");

    try {
      console.log("📝 Updating deployment status → PROGRESS");

      /* await prisma.deployment.update({
        where: {
          id: deploymentId,
        },
        data: {
          deploymentStatus: "PROGRESS",
        },
      }); */

      await deploymentStatusUpdate({
        deploymentId: deploymentId,
        deploymentStatus: "PROGRESS",
      });

      console.log("🐳 Creating Docker container...");

      const container = await docker.createContainer({
        Image: "quikploy-builder:latest",

        Env: [
          `PROJECT_ID=${projectId}`,
          `DEPLOYMENT_ID=${deploymentId}`,
          `GIT_REPOSITORY_URL=${gitRepoURL}`,

          `RUSTFS_ENDPOINT=${process.env.RUSTFS_ENDPOINT}`,
          `RUSTFS_ACCESS_KEY=${process.env.RUSTFS_ACCESS_KEY}`,
          `RUSTFS_SECRET_KEY=${process.env.RUSTFS_SECRET_KEY}`,
          `BUCKET_NAME=${process.env.BUCKET_NAME}`,
        ],

        HostConfig: {
          AutoRemove: true,
        },
      });

      console.log("✅ Container created");
      console.log("Container ID:", container.id);

      console.log("▶️ Starting container...");
      await container.start();

      console.log("📜 Streaming container logs...");

      const stream = await container.logs({
        stdout: true,
        stderr: true,
        follow: true,
      });

      stream.on("data", (chunk) => {
        console.log(`[CONTAINER]: ${chunk.toString()}`);
      });

      console.log("⏳ Waiting for container to finish...");

      const result = await container.wait();

      console.log("🏁 Container exited");
      console.log("Exit Code:", result.StatusCode);

      const finalStatus = result.StatusCode === 0 ? "READY" : "FAIL";

      console.log(`📝 Updating deployment status → ${finalStatus}`);

      await deploymentStatusUpdate({
        deploymentId: deploymentId,
        deploymentStatus: finalStatus,
      });

      console.log("✅ Deployment complete");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━");
    } catch (error) {
      console.error("❌ Worker Job Failed");
      console.error(error);

      await deploymentStatusUpdate({
        deploymentId: deploymentId,
        deploymentStatus: "FAIL",
      });

      throw error;
    }
  },
  {
    connection,
    lockDuration: 10 * 60 * 1000, // 10 mins
    concurrency: 2,
  }
);

worker.on("ready", () => {
  console.log("✅ Deploy Worker Ready");
});

worker.on("active", (job) => {
  console.log(`🚀 Processing Job ${job.id}`);
});

worker.on("completed", (job) => {
  console.log(`✅ Job ${job.id} Completed`);
});

worker.on("failed", (job, err) => {
  console.error(`❌ Job ${job?.id} Failed`);
  console.error(err);
});

worker.on("error", (err) => {
  console.error("❌ Worker Error");
  console.error(err);
});
```

```ts
// -> /apps/build-server/src/deployment-status-update.ts

type DeploymentStatus = "QUEUE" | "PROGRESS" | "READY" | "FAIL";

type DeploymentStatusUpdateProps = {
  deploymentId: string;
  deploymentStatus: DeploymentStatus;
};

const API_BASE_URL = "http://localhost:3001";

export async function deploymentStatusUpdate({
  deploymentId: id,
  deploymentStatus,
}: DeploymentStatusUpdateProps) {
  const response = await fetch(`${API_BASE_URL}/api/v1/deploy/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ deploymentStatus }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Failed to update status to ${deploymentStatus}:`, errorText);
    throw new Error(`Status update failed: ${response.statusText}`);
  }
}
```

```ts
// -> /apps/build-server/src/uploader.ts

/* // packages
import fs from "fs";
import path from "path";
import mime from "mime-types";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { S3Client } from "@aws-sdk/client-s3";

// local modules

const BUCKET = process.env.BUCKET_NAME!;
const DIST_DIR = "/workspace/dist";

const PROJECT_ID = process.env.PROJECT_ID!;
const DEPLOYMENT_ID = process.env.DEPLOYMENT_ID!;

const rustfsClient = new S3Client({
  endpoint: process.env.RUSTFS_ENDPOINT!,
  region: "auto",
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.RUSTFS_ACCESS_KEY!,
    secretAccessKey: process.env.RUSTFS_SECRET_KEY!,
  },
});

async function uploadFolder(dir: string, prefix: string = "") {
  const entries = fs.readdirSync(dir);

  for (const entry of entries) {
    const full = path.join(dir, entry);
    const rel = path.join(prefix, entry);

    const stat = fs.statSync(full);

    if (stat.isDirectory()) {
      await uploadFolder(full, rel);
      continue;
    }

    await rustfsClient.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: `deployments/${PROJECT_ID}/${DEPLOYMENT_ID}/${rel}`,
        Body: fs.createReadStream(full),
        ContentType: mime.lookup(full) || "application/octet-stream",
      })
    );

    console.log(`Uploaded ${rel}`);
  }
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error("dist folder missing");
  }

  await uploadFolder(DIST_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
 */

import fs from "fs";
import path from "path";
import mime from "mime-types";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

// ---------- CONFIG ----------

const BUCKET = process.env.BUCKET_NAME!;
const PROJECT_ID = process.env.PROJECT_ID!;
const DEPLOYMENT_ID = process.env.DEPLOYMENT_ID!;

// Priority: CLI arg → ENV → fallback
const DIST_DIR =
  process.argv[2] || process.env.DIST_DIR || "/home/app/output/dist";

// ---------- VALIDATION ----------

if (!BUCKET) throw new Error("Missing BUCKET_NAME");
if (!PROJECT_ID) throw new Error("Missing PROJECT_ID");
if (!DEPLOYMENT_ID) throw new Error("Missing DEPLOYMENT_ID");

// ---------- S3 CLIENT ----------

const s3 = new S3Client({
  endpoint: process.env.RUSTFS_ENDPOINT!,
  region: "auto",
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.RUSTFS_ACCESS_KEY!,
    secretAccessKey: process.env.RUSTFS_SECRET_KEY!,
  },
});

// ---------- UPLOAD LOGIC ----------

async function uploadFolder(dir: string, baseDir: string) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    // Create relative path from base dir
    const relativePath = path.relative(baseDir, fullPath);

    if (entry.isDirectory()) {
      await uploadFolder(fullPath, baseDir);
      continue;
    }

    const contentType = mime.lookup(fullPath) || "application/octet-stream";

    const key = `deployments/${PROJECT_ID}/${DEPLOYMENT_ID}/${relativePath}`;

    try {
      await s3.send(
        new PutObjectCommand({
          Bucket: BUCKET,
          Key: key,
          Body: fs.createReadStream(fullPath),
          ContentType: contentType,
        })
      );

      console.log(`✅ Uploaded: ${relativePath}`);
    } catch (err) {
      console.error(`❌ Failed: ${relativePath}`);
      throw err;
    }
  }
}

// ---------- MAIN ----------

async function main() {
  console.log("📂 Using dist dir:", DIST_DIR);

  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`Dist folder not found at: ${DIST_DIR}`);
  }

  const stat = fs.statSync(DIST_DIR);
  if (!stat.isDirectory()) {
    throw new Error(`Provided path is not a directory: ${DIST_DIR}`);
  }

  console.log("☁️ Starting upload...\n");

  await uploadFolder(DIST_DIR, DIST_DIR);

  console.log("\n🎉 Upload complete");
}

// ---------- RUN ----------

main().catch((err) => {
  console.error("💥 Upload failed:");
  console.error(err);
  process.exit(1);
});
```

```Dockerfile

//-> /apps/build-server/Dockerfile

FROM ubuntu:noble

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y \
    curl git ca-certificates bash \
 && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
 && apt-get install -y nodejs \
 && npm install -g pnpm \
 && apt-get clean \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /home/app

COPY package.json pnpm-lock.yaml* ./

RUN pnpm install --prod

COPY dist ./dist
COPY main.sh ./main.sh

RUN chmod +x ./main.sh

ENTRYPOINT ["/bin/bash", "/home/app/main.sh"]

```

```sh
//-> /apps/build-server/main.sh

#!/bin/bash
set -e

echo "🚀 Builder started"

echo "Repo: $GIT_REPOSITORY_URL"
echo "Project: $PROJECT_ID"
echo "Deployment: $DEPLOYMENT_ID"

if [ -z "$GIT_REPOSITORY_URL" ]; then
  echo "❌ Missing repo URL"
  exit 1
fi

export CI=true

echo "📥 Cloning..."
git clone --depth=1 "$GIT_REPOSITORY_URL" /home/app/output

cd /home/app/output

if [ ! -f package.json ]; then
  echo "❌ No package.json"
  exit 1
fi

echo "📦 Installing deps..."
if [ -f pnpm-lock.yaml ]; then
  pnpm install --frozen-lockfile
else
  pnpm install
fi

echo "🏗️ Building..."
pnpm run build

if [ ! -d dist ]; then
  echo "❌ dist not found"
  exit 1
fi

echo "☁️ Uploading..."
node /home/app/dist/uploader.js /home/app/output/dist

echo "✅ Build finished"
```

```prisma

// database schema for the project
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

// Looking for ways to speed up your queries, or scale easily with your serverless or edge functions?
// Try Prisma Accelerate: https://pris.ly/cli/accelerate-init

generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model User {
  id            String    @id @default(cuid())
  name          String
  email         String
  emailVerified Boolean   @default(false)
  image         String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  sessions      Session[]
  accounts      Account[]

  projects Project[]

  @@unique([email])
  @@map("users")
}

model Session {
  id        String   @id
  expiresAt DateTime
  token     String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  ipAddress String?
  userAgent String?
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([token])
  @@index([userId])
  @@map("sessions")
}

model Account {
  id                    String    @id
  accountId             String
  providerId            String
  userId                String
  user                  User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  accessToken           String?
  refreshToken          String?
  idToken               String?
  accessTokenExpiresAt  DateTime?
  refreshTokenExpiresAt DateTime?
  scope                 String?
  password              String?
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt

  @@index([userId])
  @@map("accounts")
}

model Verification {
  id         String   @id
  identifier String
  value      String
  expiresAt  DateTime
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  @@index([identifier])
  @@map("verifications")
}

model Project {
  id           String  @id @default(cuid())
  projectName  String
  gitRepoURL   String
  subdomain    String
  customDomain String? @unique

  user   User   @relation(fields: [userId], references: [id])
  userId String

  deployments Deployment[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("projects")
}

model Deployment {
  id               String           @id @default(cuid())
  deploymentStatus DeploymentStatus

  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  projectId String
  logs      Log[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("deployments")
}

model Log {
  id String @id @default(cuid())

  message String
  level   LogLevel

  source    String?
  timestamp DateTime @default(now())

  deployment   Deployment @relation(fields: [deploymentId], references: [id])
  deploymentId String

  @@index([deploymentId])
  @@map("logs")
}

enum LogLevel {
  INFO
  ERROR
  WARN
  DEBUG
}

enum DeploymentStatus {
  QUEUE
  PROGRESS
  READY
  FAIL
}


```

</Context>

<Instruction>
Next I wanna be able to see the deployed url in the frontend maybe use a proxy server.
</Instruction>
