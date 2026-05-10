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
  }
);

export default deployRoutes;
