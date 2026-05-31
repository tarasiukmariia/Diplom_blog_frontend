import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { usePostApiAuthRegister } from "../../../api/auth/auth";
import toast from "react-hot-toast";
import Button from "../../../components/ui/Button";
import TextField from "../../../components/ui/TextField";
import Switch from "../../../components/ui/Switch";
import { useState } from "react";

const schema = z
  .object({
    name: z.string().min(2, { message: "Ім'я — мінімум 2 символи" }),
    email: z.string().email({ message: "Введіть коректну пошту" }),
    password: z.string().min(6, { message: "Пароль — мінімум 6 символів" }),
    confirmPassword: z.string().min(6, { message: "Підтвердіть пароль" }),
    role: z.enum(["writer", "reader"], { message: "Оберіть роль" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Паролі не збігаються",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof schema>;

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

const RegisterForm = () => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register: formRegister,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { role: "reader" },
  });

  const role = watch("role", "reader");

  const navigate = useNavigate();
  const { mutate: registerUser, isPending } = usePostApiAuthRegister({
    mutation: {
      onSuccess: () => {
        toast.success("Реєстрацію успішно завершено! Увійдіть у свій акаунт.");
        navigate("/login");
      },
      onError: () => {
        toast.error("Помилка реєстрації. Спробуйте ще раз.");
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
        placeholder="Ваше ім'я"
        {...formRegister("name")}
        error={errors.name?.message}
        leftIcon={
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        }
      />
      <TextField
        label="Пошта"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        {...formRegister("email")}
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
        type={showPass ? "text" : "password"}
        autoComplete="new-password"
        placeholder="Мінімум 6 символів"
        {...formRegister("password")}
        error={errors.password?.message}
        leftIcon={
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        }
        rightIcon={
          <button type="button" className="cursor-pointer" onClick={() => setShowPass((v) => !v)} aria-label={showPass ? "Сховати" : "Показати"}>
            <EyeIcon open={showPass} />
          </button>
        }
      />
      <TextField
        label="Підтвердження пароля"
        type={showConfirm ? "text" : "password"}
        autoComplete="new-password"
        placeholder="Повторіть пароль"
        {...formRegister("confirmPassword")}
        error={errors.confirmPassword?.message}
        leftIcon={
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        }
        rightIcon={
          <button type="button" className="cursor-pointer" onClick={() => setShowConfirm((v) => !v)} aria-label={showConfirm ? "Сховати" : "Показати"}>
            <EyeIcon open={showConfirm} />
          </button>
        }
      />
      <div className="flex items-center justify-between rounded-xl border border-border-input/80 bg-bg-input px-4 py-3 dark:border-border-input-dark/80 dark:bg-bg-input-dark">
        <div>
          <p className="text-sm font-medium text-text dark:text-text-light">
            Зареєструватися як автор
          </p>
          <p className="text-xs text-text-muted dark:text-text-muted-dark">
            Автори можуть публікувати пости в блозі
          </p>
        </div>
        <Switch
          checked={role === "writer"}
          onChange={(checked) => setValue("role", checked ? "writer" : "reader")}
        />
      </div>
      <Button
        type="submit"
        className="mt-2 w-full"
        isLoading={isSubmitting || isPending}
        disabled={isSubmitting || isPending}
      >
        Зареєструватися
      </Button>
    </form>
  );
};

export default RegisterForm;
