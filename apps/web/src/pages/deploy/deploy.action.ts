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

export const deployProjectAction = async (id: string) => {
  const res = await AxiosAPI.post(`${API_BASE_URL}/api/v1/deploy/${id}`);
  console.log(res.data);

  return res.data;
};

export const deleteProjectAction = async (id: string) => {
  const res = await AxiosAPI.delete(`${API_BASE_URL}/api/v1/projects/${id}`);
  return res.data;
};

export const getLatestDeploymentStatus = async (id: string) => {
  const res = await AxiosAPI.get(`${API_BASE_URL}/api/v1/deploy/${id}/latest`);
  return res.data.data;
};
