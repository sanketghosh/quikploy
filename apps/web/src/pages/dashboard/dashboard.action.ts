import { API_BASE_URL } from "@/constants";
import { AxiosAPI } from "@/lib/axios-api";

export const getProjects = async () => {
  const res = await AxiosAPI.get(`${API_BASE_URL}/api/v1/projects`);
  return res.data.data;
};
