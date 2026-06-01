import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios";
import { useAuthStore } from "../store/auth";

const SESSION_FLAG = "auth_redirected_once";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export const customInstance = async <T = unknown>(
  config: AxiosRequestConfig,
): Promise<AxiosResponse<T>> => {
  const instance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true,
  });

  const { accessToken, setToken, clear, setGuestMode } =
    useAuthStore.getState();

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
        clear();

        if (sessionStorage.getItem(SESSION_FLAG)) {
          setGuestMode(true);
        } else {
          const currentPath = window.location.pathname + window.location.search;
          localStorage.setItem("redirectPath", currentPath);
          sessionStorage.setItem(SESSION_FLAG, "1");
          window.location.href = "/login";
        }

        throw refreshError;
      }
    }

    throw error;
  }
};

export function clearAuthRedirectFlag() {
  sessionStorage.removeItem(SESSION_FLAG);
}
