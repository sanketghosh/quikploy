import { z } from "zod";

export const DeploySchema = z.object({
  projectId: z.cuid().nonoptional(),
});

export type DeploySchemaType = z.infer<typeof DeploySchema>;
