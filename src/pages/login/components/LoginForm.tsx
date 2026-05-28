import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../../../components/ui/Button";
import TextField from "../../../components/ui/TextField";
import { usePostApiAuthLogin } from "../../../api/auth/auth";
import toast from "react-hot-toast";
import Loader from "../../../components/ui/Loader";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/auth";
import { AxiosError } from "axios";

interface ErrorResponse {
  errors?: Record<string, string>;
}

const schema = z.object({
  email: z.string().email({ message: "Enter a valid email" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
});

type LoginFormValues = z.infer<typeof schema>;

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(schema),
  });

  const navigate = useNavigate();
  const setToken = useAuthStore((state) => state.setToken);

  const { mutate: login, isPending } = usePostApiAuthLogin({
    mutation: {
      onSuccess: (data) => {
        if (!data.data.token) {
          toast.error("No token received");
          return;
        }
        toast.success("Successfully logged in!");
        setToken(data.data.token);
        const redirectPath = localStorage.getItem("redirectPath") || "/";
        navigate(redirectPath);
        localStorage.removeItem("redirectPath");
      },
      onError: (error) => {
        const axiosError = error as AxiosError<ErrorResponse>;
        if (axiosError.response?.data?.errors) {
          Object.entries(axiosError.response.data.errors).forEach(
            ([field, message]) => {
              toast.error(`${field}: ${message}`);
            }
          );
        } else {
          toast.error("Login failed. Please try again.");
        }
      },
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    login({ data: { email: data.email, password: data.password } });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <TextField
        label="Пошта"
        type="email"
        autoComplete="email"
        {...register("email")}
        error={errors.email?.message}
      />
      <TextField
        label="Пароль"
        type="password"
        autoComplete="current-password"
        {...register("password")}
        error={errors.password?.message}
      />
      <Button type="submit" className="w-full mt-2" disabled={isPending}>
        {isPending ? <Loader size={24} /> : "Зайти в акаунт"}
      </Button>
    </form>
  );
};

export default LoginForm;
