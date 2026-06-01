import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/auth";
import Button from "../../components/ui/Button";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  const navigate = useNavigate();

  const { setGuestMode } = useAuthStore();

  const handleGuestContinue = () => {
    setGuestMode(true);
    const redirectPath = localStorage.getItem("redirectPath") || "/";
    navigate(redirectPath);
    localStorage.removeItem("redirectPath");
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface px-3 py-10 transition-colors duration-500 dark:bg-surface-dark sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-80 dark:opacity-55"
        aria-hidden
      >
        <div
          className="absolute -left-1/4 top-0 h-[28rem] w-[28rem] rounded-full bg-primary-light/40 blur-3xl dark:bg-primary/25"
          style={{ animation: "blob 18s ease-in-out infinite" }}
        />
        <div
          className="absolute -right-1/4 bottom-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl dark:bg-primary-light/15"
          style={{ animation: "blob 22s ease-in-out infinite reverse" }}
        />
        <div
          className="absolute left-1/3 top-1/2 h-56 w-56 rounded-full bg-secondary/70 blur-3xl dark:bg-primary/15"
          style={{ animation: "float 14s ease-in-out infinite" }}
        />
      </div>
      <div className="relative flex w-full max-w-md flex-col items-center rounded-3xl border border-border/40 bg-white/92 p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] backdrop-blur-xl dark:border-border-dark/50 dark:bg-[#141414]/90 sm:max-w-lg sm:p-9 md:max-w-xl">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:text-text-muted-dark dark:hover:text-primary-light"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          На головну
        </Link>
        {children}
        <div className="mt-4 w-full text-center">
          <Button variant="ghost" onClick={handleGuestContinue}>
            Продовжити як гість
          </Button>
        </div>
        <div className="mt-8 w-full text-center text-xs text-text-muted dark:text-text-muted-dark">
          &copy; {new Date().getFullYear()} GlowHub. Краса, яка надихає.
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
