import type { DeployFormValues } from "@/pages/deploy/deploy.schema";

export async function deployAction(payload: DeployFormValues) {
  console.log(payload);
}
