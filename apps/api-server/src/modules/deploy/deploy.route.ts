import { authSessionMiddleware } from "@/middleware";
import { HonoEnv } from "@/types";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { prisma } from "@quikploy/database";
import { generateSlug } from "random-word-slugs";
import { ProjectIdSchema } from "./deploy.schema";
import { NOT_FOUND } from "@/constants/http-status-code";
import Docker from "dockerode";

const docker = new Docker();

const deployRoutes = new Hono<HonoEnv>();

deployRoutes.use("*", authSessionMiddleware);

deployRoutes.post("/", zValidator("param", ProjectIdSchema), async (c) => {
  const user = c.get("user");
  const { id: projectId } = c.req.valid("param");

  // console.log(user.email);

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

  // spawn container
  const container = await docker.createContainer({
    Image: "build-server:latest",
    Env: [
      `GIT_REPO=${project.gitRepoURL}`,
      `PROJECT_ID=${projectId}`,
      `DEPLOYMENT_ID=${deployment.id}`,
    ],
    HostConfig: {
      AutoRemove: true,
    },
  });

  await container.start();

  await prisma.deployment.update({
    where: {
      id: deployment.id,
    },
    data: {
      deploymentStatus: "PROGRESS",
    },
  });

  const stream = await container.attach({
    stream: true,
    stdout: true,
    stderr: true,
  });

  stream.on("data", async (chunk: Buffer) => {
    const log = chunk.toString();

    // await prisma.lo
  });

  return c.json({
    message: "Deploy route has been hit.",
  });
});

export default deployRoutes;
