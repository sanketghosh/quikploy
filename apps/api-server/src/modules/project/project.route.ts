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
