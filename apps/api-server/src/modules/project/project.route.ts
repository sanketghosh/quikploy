// packages
import { Hono } from "hono";
import { generateSlug } from "random-word-slugs";
import { zValidator } from "@hono/zod-validator";

// local modules
import { HonoEnv } from "@/types";
import {
  BAD_REQUEST,
  CONFLICT,
  CREATED,
  NOT_FOUND,
  OK,
} from "@/constants/http-status-code";
import {
  ProjectIdSchema,
  ProjectSchema,
  UpdateCustomDomainSchema,
  UpdateProjectNameSchema,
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
      BAD_REQUEST,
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
    CREATED,
  );
});

projectRoutes.get("/", async (c) => {
  const user = c.get("user");

  const projects = await prisma.project.findMany({
    where: {
      userId: user.id,
    },
    include: {
      deployments: true,
      bookmarks: {
        where: {
          userId: user.id,
        },
        select: {
          id: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const formattedProjects = projects.map((project) => ({
    ...project,
    isBookmarked: project.bookmarks.length > 0,
  }));

  return c.json(
    {
      data: formattedProjects,
      message: "Projects data has been fetched.",
    },
    OK,
  );
});

projectRoutes.get("/:id", zValidator("param", ProjectIdSchema), async (c) => {
  const { id } = await c.req.valid("param");

  const project = await prisma.project.findUnique({
    where: {
      id: id,
    },
    include: {
      deployments: true,
    },
  });

  return c.json(
    {
      data: project,
      message: "Project data has been fetched.",
    },
    OK,
  );
});

projectRoutes.patch(
  "/:id/project-name",
  zValidator("param", ProjectIdSchema),
  zValidator("json", UpdateProjectNameSchema),
  async (c) => {
    const user = c.get("user");

    const { id } = c.req.valid("param");
    const { project_name } = c.req.valid("json");

    // get current project
    const currentProject = await prisma.project.findUnique({
      where: { id },
    });

    if (!currentProject || currentProject.userId !== user.id) {
      return c.json({ message: "Project not found" }, NOT_FOUND);
    }

    const updatedProject = await prisma.project.update({
      where: {
        id,
        // userId: user.id,
      },
      data: {
        projectName: project_name,
      },
    });

    return c.json({
      data: updatedProject,
      message: "Project has been updated.",
    });
  },
);

projectRoutes.patch(
  "/:id/customdomain",
  zValidator("param", ProjectIdSchema),
  zValidator("json", UpdateCustomDomainSchema),
  async (c) => {
    const user = c.get("user");

    const { id } = c.req.valid("param");
    const { customdomain } = c.req.valid("json");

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
        NOT_FOUND,
      );
    }

    // same domain in same project
    if (project.customDomain === customdomain) {
      return c.json(
        {
          message: "This custom domain is already assigned to this project.",
        },
        CONFLICT,
      );
    }

    // DOMAIN USED ELSEWHERE
    const existingDomain = await prisma.project.findFirst({
      where: {
        customDomain: customdomain,
        NOT: {
          id,
        },
      },
    });

    if (existingDomain) {
      return c.json(
        {
          message: "Custom domain already in use.",
        },
        CONFLICT,
      );
    }

    await prisma.project.update({
      where: {
        id,
      },
      data: {
        customDomain: customdomain,
      },
    });

    return c.json(
      {
        message: "Custom domain updated successfully.",
      },
      OK,
    );
  },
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
        NOT_FOUND,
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
  },
);

projectRoutes.post(
  "/:id/bookmark",
  zValidator("param", ProjectIdSchema),
  async (c) => {
    const user = c.get("user");
    const { id } = c.req.valid("param");

    const bookmarked = await prisma.$transaction(async (tx) => {
      const existing = await tx.bookmark.findUnique({
        where: {
          user_project_bookmark: {
            userId: user.id,
            projectId: id,
          },
        },
      });

      // remove bookmark
      if (existing) {
        await tx.bookmark.delete({
          where: {
            user_project_bookmark: {
              userId: user.id,
              projectId: id,
            },
          },
        });

        return false;
      }

      // create bookmark
      await tx.bookmark.create({
        data: {
          userId: user.id,
          projectId: id,
        },
      });

      return true;
    });

    return c.json(
      {
        bookmarked,
        message: bookmarked
          ? "Project bookmarked successfully."
          : "Bookmark removed successfully.",
      },
      OK,
    );
  },
);

export default projectRoutes;
