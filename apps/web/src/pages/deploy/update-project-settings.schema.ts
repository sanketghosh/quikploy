import z from "zod";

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
