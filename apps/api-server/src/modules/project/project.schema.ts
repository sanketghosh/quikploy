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

export const ProjectSettingsSchema = z.object({
  project_name: z
    .string()
    .nonempty("Project name must be filled.")
    .max(30, "Maximum thirty characters allowed."),
  customdomain: z
    .string()
    .nonempty("Custom must be filled.")
    .max(20, "Maximum thirty characters allowed."),
});

export type ProjectValues = z.infer<typeof ProjectSchema>;
export type ProjectIdValue = z.infer<typeof ProjectIdSchema>;
export type ProjectSettingsFormValues = z.infer<typeof ProjectSettingsSchema>;
