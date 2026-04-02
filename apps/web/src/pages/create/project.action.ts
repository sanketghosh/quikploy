import {
  ProjectSchema,
  type ProjectFormValues,
} from "@/pages/create/project.schema";
import { AxiosAPI } from "@/lib/axios-api";
import { API_BASE_URL } from "@/constants";

export async function projectCreateAction(payload: ProjectFormValues) {
  const parsed = ProjectSchema.safeParse(payload);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Not a valid input.");
  }

  console.log(parsed.data);

  const res = await AxiosAPI.post(
    `${API_BASE_URL}/api/v1/projects`,
    parsed.data,
  );

  return res.data.data;
}
