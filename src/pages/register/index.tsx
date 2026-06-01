import AuthLayout from "../../layouts/auth/AuthLayout";
import RegisterForm from "./components/RegisterForm";
import { Link } from "react-router-dom";
import Seo from "../../components/Seo";
import { unsplash } from "../../constants/unsplashPlaceholders";

const RegisterPage = () => {
  return (
    <AuthLayout>
      <Seo
        title="Реєстрація | Блог візажиста Марії"
        description="Зареєструйтеся на GlowHub — як майстер з власним портфоліо або як клієнт для запису на консультацію."
        image={unsplash.eyeshadowLook.w400}
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <div className="mb-7 flex flex-col items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-gradient-to-br from-primary-light/40 to-primary/20 text-primary shadow-sm dark:border-primary/40 dark:from-primary/25 dark:to-primary/10 dark:text-primary-light">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </div>
        <div className="text-center">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-primary dark:text-primary-light">
            Створіть акаунт
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">
            Зареєструйтеся, щоб почати
          </p>
        </div>
      </div>
      <div className="w-full">
        <RegisterForm />
      </div>
      <div className="mt-5 text-center">
        <span className="text-sm text-text-muted dark:text-text-muted-dark">
          Вже маєте акаунт?{" "}
        </span>
        <Link
          to="/login"
          className="text-sm font-semibold text-primary hover:underline dark:text-primary-light"
        >
          Увійти
        </Link>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
