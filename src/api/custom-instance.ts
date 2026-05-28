import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios";
import { useAuthStore } from "../store/auth";

export const customInstance = async <T = unknown>(
  config: AxiosRequestConfig,
): Promise<AxiosResponse<T>> => {
  const instance = axios.create({
    baseURL: "http://localhost:3000",
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true,
  });

  const { accessToken, setToken, clear } = useAuthStore.getState();

  if (accessToken) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${accessToken}`,
    };
  }

  try {
    return await instance.request<T>(config);
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      (error.response?.status === 401 || error.response?.status === 403)
    ) {
      try {
        const refreshResponse = await instance.post<{ accessToken: string }>(
          "/api/auth/refresh",
          {},
          { withCredentials: true },
        );

        const newAccessToken = refreshResponse.data.accessToken;
        if (!newAccessToken) {
          throw new Error("No access token returned from refresh endpoint");
        }
        setToken(newAccessToken);

        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${newAccessToken}`,
        };

        return await instance.request<T>(config);
      } catch (refreshError) {
        const currentPath = window.location.pathname + window.location.search;
        localStorage.setItem("redirectPath", currentPath);
        clear();
        window.location.href = "/login";
        throw refreshError;
      }
    }

    throw error;
  }
};
