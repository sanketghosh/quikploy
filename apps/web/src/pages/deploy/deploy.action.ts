import { API_BASE_URL } from "@/constants";
import { AxiosAPI } from "@/lib/axios-api";
import type { DeploySettingsFormValues } from "./deploy-settings.schema";

export const getProject = async (id: string) => {
  const res = await AxiosAPI.get(`${API_BASE_URL}/api/v1/projects/${id}`);

  return res.data.data;
};

type UpdateDeploySettingsProps = {
  data: DeploySettingsFormValues;
  id: string;
};

export const updateDeploySettings = async ({
  data,
  id,
}: UpdateDeploySettingsProps) => {
  const res = await AxiosAPI.put(`${API_BASE_URL}/api/v1/projects/${id}`, data);
  return res.data.data;
};
