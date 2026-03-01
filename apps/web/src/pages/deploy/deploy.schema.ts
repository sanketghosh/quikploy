import z from "zod";

export const DeploySchema = z.object({
  repo_url: z.url("Repository URL must be a valid one."),
});

export type DeployFormValues = z.infer<typeof DeploySchema>;
