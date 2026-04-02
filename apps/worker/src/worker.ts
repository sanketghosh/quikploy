import { Worker } from "bullmq";
import IORedis from "ioredis";
import Docker from "dockerode";
import { prisma } from "@quikploy/database";
import { deployQueue } from "@quikploy/queue";
import { log } from "@quikploy/logger";

const connection = new IORedis();
const docker = new Docker();

new Worker(
  "deploy-queue",
  async (job) => {
    const { projectId, deploymentId, gitRepoURL } = job.data;

    try {
      await prisma.deployment.update({
        where: {
          id: deploymentId,
        },
        data: {
          deploymentStatus: "PROGRESS",
        },
      });

      await log({
        deploymentId,
        message: "Deployment started.",
      });

      const container = await docker.createContainer({
        Image: "build-server:latest",
        Env: [
          `PROJECT_ID=${projectId}`,
          `DEPLOYMENT_ID=${deploymentId}`,
          `GIT_REPOSITORY_URL=${gitRepoURL}`,
        ],
        HostConfig: {
          AutoRemove: true,
        },
      });

      await container.start();

      const stream = await container.logs({
        stdout: true,
        stderr: true,
        follow: true,
      });

      stream.on("data", async (chunk) => {
        const msg = chunk.toString();

        await log({
          deploymentId,
          message: msg,
          level: msg.toLowerCase().includes("error") ? "ERROR" : "INFO",
          source: "build",
        });
      });

      await container.wait();

      await prisma.deployment.update({
        where: { id: deploymentId },
        data: { deploymentStatus: "READY" },
      });

      await log({
        deploymentId,
        message: "Deployment completed successfully",
      });
    } catch (error: Error | any) {
      await prisma.deployment.update({
        where: { id: deploymentId },
        data: { deploymentStatus: "FAIL" },
      });

      await log({
        deploymentId,
        level: "ERROR",
        message: error?.message,
        source: "worker",
      });
    }
  },
  { connection }
);
