import { API_BASE_URL } from "@/constants";
import axios from "axios";

export const AxiosAPI = axios.create({
  // baseURL: API_BASE_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

AxiosAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error("ERROR! Unauthorized access.");
      throw new Error("ERROR! Unauthorized access.");
    }
    return Promise.reject(error);
  },
);
