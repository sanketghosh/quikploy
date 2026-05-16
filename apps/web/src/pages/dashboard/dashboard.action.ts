import { API_BASE_URL } from "@/constants";
import { AxiosAPI } from "@/lib/axios-api";

export const getProjects = async () => {
  const res = await AxiosAPI.get(`${API_BASE_URL}/api/v1/projects`);
  return res.data.data;
};

export const toggleBookmark = async (projectId: string) => {
  console.log(projectId);

  const res = await AxiosAPI.post(
    `${API_BASE_URL}/api/v1/projects/${projectId}/bookmark`,
  );

  console.log(res.data);

  return res.data;
};
