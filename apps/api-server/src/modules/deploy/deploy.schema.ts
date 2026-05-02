import { z } from "zod";
import { DeploymentStatus } from "@quikploy/database";

export const ProjectIdSchema = z.object({
  id: z.cuid("Invalid CUID format"),
});

export const ProjectDeployStatusSchema = z.object({
  deploymentStatus: z.enum(DeploymentStatus, "Is not a valid status."),
});

export type ProjectIdValue = z.infer<typeof ProjectIdSchema>;
export type ProjectDeployStatusValue = z.infer<
  typeof ProjectDeployStatusSchema
>;
