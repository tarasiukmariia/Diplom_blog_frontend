import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios";

export const customInstance = async <T = unknown>(
  config: AxiosRequestConfig,
): Promise<AxiosResponse<T>> => {
  const instance = axios.create({
    baseURL: "http://localhost:3000",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return instance.request<T>(config);
};
