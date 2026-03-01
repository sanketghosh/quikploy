import { createAuthClient } from "better-auth/react";
export const authClient = createAuthClient({
  // base url of the server
  baseURL: "http://localhost:3000",
});
