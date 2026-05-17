// packages
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";

// local modules
import { HonoEnv } from "@/types";
import {
  DeploymentIdSchema,
  ProjectDeployStatusSchema,
  ProjectIdSchema,
} from "@/modules/deploy/deploy.schema";
import { prisma } from "@quikploy/database";
import { deployQueue } from "@quikploy/queue";
import { authSessionMiddleware } from "@/middleware";
import { NOT_FOUND } from "@/constants/http-status-code";
import { streamSSE } from "hono/streaming";
import Redis from "ioredis";

const redisPublisher = new Redis({ host: "127.0.0.1", port: 6379 });
const redisSubscriber = new Redis({ host: "127.0.0.1", port: 6379 });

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
        NOT_FOUND,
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
      deploymentId: deployment.id,
    });
  },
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
  },
);

deployRoutes.get(
  "/:id/latest",
  zValidator("param", ProjectIdSchema),
  async (c) => {
    const { id: projectId } = c.req.valid("param");

    const latestDeployment = await prisma.deployment.findFirst({
      where: {
        projectId,
      },
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        deploymentStatus: true,
        createdAt: true,
      },
    });

    if (!latestDeployment) {
      return c.json({ message: "No deployments found." }, NOT_FOUND);
    }

    return c.json({ data: latestDeployment });
  },
);

deployRoutes.post("/:id/logs", async (c) => {
  const id = c.req.param("id");
  const { log } = await c.req.json();

  const savedLog = await prisma.log.create({
    data: {
      deploymentId: id,
      message: log,
      level: "INFO",
      timestamp: new Date(),
    },
  });

  await redisPublisher.publish(`logs:${id}`, JSON.stringify(savedLog));

  return c.json({ success: true, log: savedLog });
});

deployRoutes.get("/:id/logs/stream", async (c) => {
  const id = c.req.param("id");

  return streamSSE(c, async (stream) => {
    // Send historical logs first
    const logs = await prisma.log.findMany({
      where: { deploymentId: id },
      orderBy: { timestamp: "asc" },
    });
    for (const log of logs) {
      await stream.writeSSE({
        data: JSON.stringify(log),
      });
    }

    // Stream new logs
    const listener = async (channel: string, message: string) => {
      if (channel === `logs:${id}`) {
        // Send raw JSON string directly without escaping it again or sending it as object
        await stream.writeSSE({
          data: message,
        });
      }
    };

    await redisSubscriber.subscribe(`logs:${id}`);
    redisSubscriber.on("message", listener);

    stream.onAbort(() => {
      redisSubscriber.off("message", listener);
      redisSubscriber.unsubscribe(`logs:${id}`);
    });

    // Keep connection alive
    while (true) {
      await stream.sleep(1000);
    }
  });
});

export default deployRoutes;
