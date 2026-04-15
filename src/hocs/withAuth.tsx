import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth";
import { useGetApiUserMe } from "../api/users/users";
import type { ComponentType } from "react";
import type { UserRole } from "../api/blogAPI.schemas";

const withAuth = <P extends object>(
  Component: ComponentType<P>,
  requiredRoles?: UserRole[]
) => {
  return (props: P) => {
    const navigate = useNavigate();
    const { guestMode } = useAuthStore();
    const { data, isLoading } = useGetApiUserMe({
      query: {
        refetchOnWindowFocus: false,
        enabled: !guestMode,
      },
    });

    const user = data?.data;

    useEffect(() => {
      if (
        !isLoading &&
        (!user || (requiredRoles && user.role && !requiredRoles.includes(user.role)))
      ) {
        navigate("/");
      }
    }, [isLoading, user, navigate]);

    if (isLoading || !user || (requiredRoles && user.role && !requiredRoles.includes(user.role))) {
      return null;
    }

    return <Component {...props} />;
  };
};

export default withAuth;
