import { z } from "zod";

export const ProjectSchema = z.object({
  repo_url: z.url("Repository URL must be a valid one."),
  project_name: z
    .string()
    .nonempty("Project name must be filled.")
    .max(30, "Maximum thirty characters allowed."),
});

export type ProjectFormValues = z.infer<typeof ProjectSchema>;
