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

      await deploymentStatusUpdate({
        deploymentId: deploymentId,
        deploymentStatus: "PROGRESS",
      });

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
