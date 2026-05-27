import { API_BASE_URL } from "@/constants";
import { AxiosAPI } from "@/lib/axios-api";
import type {
  UpdateCustomDomainValue,
  UpdateProjectNameValue,
} from "@/pages/deploy/update-project-settings.schema";
import type { AxiosError } from "axios";

export const getProject = async (id: string) => {
  const res = await AxiosAPI.get(`${API_BASE_URL}/api/v1/projects/${id}`);

  return res.data.data;
};

type UpdateProjectNameActionProps = {
  data: UpdateProjectNameValue;
  id: string;
};

export const updateProjectNameAction = async ({
  data,
  id,
}: UpdateProjectNameActionProps) => {
  const res = await AxiosAPI.patch(
    `${API_BASE_URL}/api/v1/projects/${id}/project-name`,
    data,
  );
  return res.data.data;
};

type UpdateProjectCustomDomainActionProps = {
  data: UpdateCustomDomainValue;
  id: string;
};

export const updateProjectCustomDomainAction = async ({
  data,
  id,
}: UpdateProjectCustomDomainActionProps) => {
  try {
    const res = await AxiosAPI.patch(
      `${API_BASE_URL}/api/v1/projects/${id}/customdomain`,
      data,
    );

    return res.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    throw new Error(
      axiosError.response?.data?.message || "Could not update custom domain.",
    );
  }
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
