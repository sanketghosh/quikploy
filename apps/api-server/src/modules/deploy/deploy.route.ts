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
