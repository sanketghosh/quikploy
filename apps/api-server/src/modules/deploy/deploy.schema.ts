import { z } from "zod";

export const ProjectIdSchema = z.object({
  id: z.cuid("Invalid CUID format"),
});

export type ProjectIdValue = z.infer<typeof ProjectIdSchema>;
