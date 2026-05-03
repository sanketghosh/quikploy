import { z } from "zod";
import { DeploymentStatus } from "@quikploy/database";

export const ProjectIdSchema = z.object({
  id: z.cuid("Invalid CUID format"),
});

export const DeploymentIdSchema = z.object({
  id: z.cuid("Invalid deployment ID"),
});

export const ProjectDeployStatusSchema = z.object({
  deploymentStatus: z.enum(DeploymentStatus),
});

export type ProjectIdValue = z.infer<typeof ProjectIdSchema>;
export type ProjectDeployStatusValue = z.infer<
  typeof ProjectDeployStatusSchema
>;
export type DeploymentIdSchemaValue = z.infer<typeof DeploymentIdSchema>;
