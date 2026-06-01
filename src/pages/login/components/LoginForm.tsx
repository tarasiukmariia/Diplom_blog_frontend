import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../../../components/ui/Button";
import TextField from "../../../components/ui/TextField";
import { usePostApiAuthLogin } from "../../../api/auth/auth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/auth";
import { AxiosError } from "axios";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getApiUserMe,
  getGetApiUserMeQueryKey,
} from "../../../api/users/users";
import { clearAuthRedirectFlag } from "../../../api/custom-instance";

interface ErrorResponse {
  errors?: Record<string, string>;
}

const schema = z.object({
  email: z.string().email({ message: "Введіть коректну пошту" }),
  password: z
    .string()
    .min(6, { message: "Пароль — мінімум 6 символів" }),
});

type LoginFormValues = z.infer<typeof schema>;

const getSafeRedirectPath = () => {
  const redirectPath = localStorage.getItem("redirectPath");

  if (!redirectPath || redirectPath === "/login" || redirectPath === "/register") {
    return "/";
  }

  return redirectPath;
};

const EyeIcon = ({ open }: { open: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {open ? (
      <>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" y1="2" x2="22" y2="22" />
      </>
    )}
  </svg>
);

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(schema),
  });

  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const setToken = useAuthStore((state) => state.setToken);

  const { mutate: login, isPending } = usePostApiAuthLogin({
    mutation: {
      onSuccess: async (data) => {
        if (!data.data.token) {
          toast.error("Токен не отримано");
          return;
        }
        setToken(data.data.token);
        clearAuthRedirectFlag();

        await queryClient.fetchQuery({
          queryKey: getGetApiUserMeQueryKey(),
          queryFn: () => getApiUserMe(),
        });

        const redirectPath = getSafeRedirectPath();
        localStorage.removeItem("redirectPath");
        toast.success("Успішний вхід!");
        navigate(redirectPath, { replace: true });
      },
      onError: (error) => {
        const axiosError = error as AxiosError<ErrorResponse>;
        if (axiosError.response?.data?.errors) {
          Object.entries(axiosError.response.data.errors).forEach(([f, m]) =>
            toast.error(`${f}: ${m}`)
          );
        } else {
          toast.error("Невірна пошта або пароль. Спробуйте ще раз.");
        }
      },
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => login({ data }))} className="flex flex-col gap-4">
      <TextField
        label="Пошта"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        {...register("email")}
        error={errors.email?.message}
        leftIcon={
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 6-10 7L2 6" />
          </svg>
        }
      />
      <TextField
        label="Пароль"
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
        placeholder="••••••••"
        {...register("password")}
        error={errors.password?.message}
        leftIcon={
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        }
        rightIcon={
          <button
            type="button"
            className="cursor-pointer"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Сховати пароль" : "Показати пароль"}
          >
            <EyeIcon open={showPassword} />
          </button>
        }
      />
      <Button type="submit" className="mt-2 w-full" isLoading={isPending} disabled={isPending}>
        Зайти в акаунт
      </Button>
    </form>
  );
};

export default LoginForm;
