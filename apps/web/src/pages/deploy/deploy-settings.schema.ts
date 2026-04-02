import z from "zod";

export const DeploySettingsSchema = z.object({
  project_name: z
    .string()
    .nonempty("Project name must be filled.")
    .max(30, "Maximum thirty characters allowed."),
  customdomain: z
    .string()
    .nonempty("Custom must be filled.")
    .max(20, "Maximum thirty characters allowed."),
});

export type DeploySettingsFormValues = z.infer<typeof DeploySettingsSchema>;
