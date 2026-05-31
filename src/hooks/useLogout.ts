import { useAuthStore } from "../store/auth";
import { useNavigate } from "react-router-dom";
import { usePostApiAuthLogout } from "../api/auth/auth";
import { clearAuthRedirectFlag } from "../api/custom-instance";
import toast from "react-hot-toast";
import queryClient from "../utils/queryClient";

export const useLogout = () => {
  const { clear } = useAuthStore();
  const navigate = useNavigate();

  return usePostApiAuthLogout({
    mutation: {
      onSuccess: () => {
        clear();
        clearAuthRedirectFlag();
        queryClient.clear();
        navigate("/login");
      },
      onError: () => {
        toast.error("Logout failed. Please try again.");
      },
    },
  });
};
