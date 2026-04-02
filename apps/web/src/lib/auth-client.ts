import { AUTH_BASE_URL } from "@/constants";
import { createAuthClient } from "better-auth/react";
export const authClient = createAuthClient({
  baseURL: AUTH_BASE_URL,
});
