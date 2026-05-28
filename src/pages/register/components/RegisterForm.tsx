import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { usePostApiAuthRegister } from "../../../api/auth/auth";
import toast from "react-hot-toast";
import Button from "../../../components/ui/Button";
import TextField from "../../../components/ui/TextField";
import Loader from "../../../components/ui/Loader";
import Switch from "../../../components/ui/Switch";

const schema = z
  .object({
    name: z.string().min(2, { message: "Name is required" }),
    email: z.string().email({ message: "Enter a valid email" }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" }),
    confirmPassword: z.string().min(6, { message: "Confirm your password" }),
    role: z.enum(["writer", "reader"], { message: "Role is required" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof schema>;

const RegisterForm = () => {
  const {
    register: formRegister,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(schema),
  });

  const role = watch("role", "reader");

  const navigate = useNavigate();
  const { mutate: registerUser, isPending } = usePostApiAuthRegister({
    mutation: {
      onSuccess: () => {
        toast.success("Registration successful! Redirecting to login...");
        navigate("/login");
      },
      onError: () => {
        toast.error("Registration failed. Please try again.");
      },
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    registerUser({
      data: {
        username: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <TextField
        label="Ім'я"
        type="text"
        autoComplete="name"
        {...formRegister("name")}
        error={errors.name?.message}
      />
      <TextField
        label="Пошта"
        type="email"
        autoComplete="email"
        {...formRegister("email")}
        error={errors.email?.message}
      />
      <TextField
        label="Пароль"
        type="password"
        autoComplete="new-password"
        {...formRegister("password")}
        error={errors.password?.message}
      />
      <TextField
        label="Підтвердження пароля"
        type="password"
        autoComplete="new-password"
        {...formRegister("confirmPassword")}
        error={errors.confirmPassword?.message}
      />
      <div className="flex items-center gap-2">
        <span className="text-text-muted dark:text-text-muted-dark">
          Зареєструватися як автор?
        </span>
        <Switch
          checked={role === "writer"}
          onChange={(checked) => setValue("role", checked ? "writer" : "reader")}
        />
      </div>
      <Button
        type="submit"
        className="w-full mt-2"
        disabled={isSubmitting || isPending}
      >
        {isPending ? <Loader size={24} /> : "Зареєструватися"}
      </Button>
    </form>
  );
};

export default RegisterForm;
