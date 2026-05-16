import { z } from "zod";

export const ProjectSchema = z.object({
  repo_url: z.url("Repository URL must be a valid one."),
  project_name: z
    .string()
    .nonempty("Repository name must be filled.")
    .max(30, "Maximum thirty characters allowed."),
});

export const ProjectIdSchema = z.object({
  id: z.cuid("Invalid CUID format"),
});

export const UpdateProjectNameSchema = z.object({
  project_name: z
    .string()
    .nonempty("Project name must be filled.")
    .max(30, "Maximum thirty characters allowed."),
});

export const UpdateCustomDomainSchema = z.object({
  customdomain: z
    .string()
    .nonempty("Custom must be filled.")
    .max(20, "Maximum thirty characters allowed."),
});

export type UpdateProjectNameValue = z.infer<typeof UpdateProjectNameSchema>;
export type UpdateCustomDomainValue = z.infer<typeof UpdateCustomDomainSchema>;
export type ProjectValues = z.infer<typeof ProjectSchema>;
export type ProjectIdValue = z.infer<typeof ProjectIdSchema>;
