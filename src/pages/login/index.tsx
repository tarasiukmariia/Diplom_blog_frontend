import AuthLayout from "../../layouts/auth/AuthLayout";
import LoginForm from "./components/LoginForm";
import { Link } from "react-router-dom";
import Seo from "../../components/Seo";

const LoginPage = () => {
  return (
    <AuthLayout>
      <Seo
        title="Увійти | Блог візажиста Олени"
        description="Увійдіть у свій акаунт, щоб залишати коментарі, зберігати улюблені пости та користуватися всіма можливостями блогу."
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <div className="mb-6 flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-3 shadow-md">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="var(--color-primary-light)" />
            <path
              d="M10 18c0-2.21 3.134-4 7-4s7 1.79 7 4v2H10v-2z"
              fill="var(--color-primary)"
            />
            <circle cx="16" cy="13" r="3" fill="var(--color-primary)" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-primary dark:text-primary mb-1">
          З поверненням!
        </h1>
        <p className="text-text-muted dark:text-text-muted-dark text-center text-base">
          Увійдіть у свій акаунт, щоб продовжити
        </p>
      </div>
      <div className="w-full mt-2">
        <LoginForm />
      </div>
      <div className="mt-4 text-center w-full">
        <span className="text-sm text-text-muted dark:text-text-muted-dark">
          Ще не маєте акаунта?{" "}
        </span>
        <Link
          to="/register"
          className="text-primary hover:underline font-semibold"
        >
          Зареєструватися
        </Link>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
