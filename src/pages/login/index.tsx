import AuthLayout from "../../layouts/auth/AuthLayout";
import LoginForm from "./components/LoginForm";
import { Link } from "react-router-dom";
import Seo from "../../components/Seo";
import { unsplash } from "../../constants/unsplashPlaceholders";

const LoginPage = () => {
  return (
    <AuthLayout>
      <Seo
        title="Увійти | Блог візажиста Марії"
        description="Увійдіть у свій акаунт на GlowHub, щоб залишати коментарі, публікувати статті та управляти портфоліо."
        image={unsplash.makeupFlatlay.w400}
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
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <div className="text-center">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-primary dark:text-primary-light">
            З поверненням!
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">
            Увійдіть у свій акаунт, щоб продовжити
          </p>
        </div>
      </div>
      <div className="w-full">
        <LoginForm />
      </div>
      <div className="mt-5 text-center">
        <span className="text-sm text-text-muted dark:text-text-muted-dark">
          Ще не маєте акаунта?{" "}
        </span>
        <Link
          to="/register"
          className="text-sm font-semibold text-primary hover:underline dark:text-primary-light"
        >
          Зареєструватися
        </Link>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
