import { authSessionMiddleware } from "@/middleware";
import { HonoEnv } from "@/types";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { prisma } from "@quikploy/database";
import { ProjectIdSchema } from "./deploy.schema";
import { NOT_FOUND } from "@/constants/http-status-code";
import { deployQueue } from "@quikploy/queue";

const deployRoutes = new Hono<HonoEnv>();

deployRoutes.use("*", authSessionMiddleware);

deployRoutes.post("/:id", zValidator("param", ProjectIdSchema), async (c) => {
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

  /*   await prisma.deployment.update({
    where: {
      id: deployment.id,
    },
    data: {
      deploymentStatus: "PROGRESS",
    },
  }); */

  return c.json({
    message: "Deploy route has been hit.",
  });
});

export default deployRoutes;
