import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: ".env",
});

import { Worker } from "bullmq";
import Docker from "dockerode";
import IORedis from "ioredis";
import { deploymentStatusUpdate } from "./deployment-status-update";
import { pushDeploymentLog } from "./deployment-log";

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

      // stream.on("data", async (chunk: Buffer) => {
      //   // Docker streams have an 8-byte header for demuxing: [type, 0, 0, 0, size1, size2, size3, size4]
      //   // If it's a raw stream without demux we'll get control chars, let's strip first 8 bytes if they match pattern or just strip non-printables
      //   const text = chunk.length >= 8 ? chunk.subarray(8).toString("utf8") : chunk.toString("utf8");
      //   const cleanText = text.replace(/\x1B\[[0-9;]*[a-zA-Z]/g, '').trim();
      //   if (!cleanText) return;

      //   console.log(`[CONTAINER]: ${cleanText}`);
      //   await pushDeploymentLog(deploymentId, cleanText);
      // });

      stream.on("data", async (chunk: Buffer) => {
        try {
          // remove docker stream header
          const payload = chunk.length > 8 ? chunk.subarray(8) : chunk;

          // convert safely
          let text = payload.toString("utf8");

          // remove ANSI escape codes
          text = text.replace(/\x1B\[[0-9;]*[A-Za-z]/g, "");

          // remove ALL null bytes
          text = text.replace(/\x00/g, "");

          // remove other problematic control chars
          text = text.replace(/[\x01-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");

          // trim
          text = text.trim();

          if (!text) return;

          console.log(`[CONTAINER]: ${text}`);

          await pushDeploymentLog(deploymentId, text);
        } catch (error) {
          console.error("Failed processing log chunk");
          console.error(error);
        }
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
  },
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
