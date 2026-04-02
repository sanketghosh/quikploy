import { z } from "zod";

export const EnvSchema = z.object({
  VITE_API_BASE_URL: z.url().nonempty(),
  VITE_AUTH_BASE_URL: z.url().nonempty(),
});

export const processEnv = EnvSchema.parse(import.meta.env);
export const API_BASE_URL = processEnv.VITE_API_BASE_URL;
export const AUTH_BASE_URL = processEnv.VITE_AUTH_BASE_URL;
