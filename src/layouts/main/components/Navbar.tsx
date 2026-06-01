import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ThemeSwitcher from "../../../components/ThemeSwitcher";
import Button from "../../../components/ui/Button";
import Sidebar from "../../../components/Sidebar";
import { useGetApiUserMe } from "../../../api/users/users";
import { useAuthStore } from "../../../store/auth";
import { useLogout } from "../../../hooks/useLogout";
import Loader from "../../../components/ui/Loader";
import axios from "axios";
import { UserRole } from "../../../api/blogAPI.schemas";
import {
  navTabClassName,
  navTabUnderlineClass,
  navTabUnderlineWidth,
} from "../navLinkStyles";

function useNavActive() {
  const { pathname } = useLocation();
  return {
    blog:
      pathname === "/blog" ||
      (pathname.startsWith("/post/") &&
        !pathname.startsWith("/post/create") &&
        !pathname.startsWith("/post/edit")),
    about: pathname === "/about",
    artists: pathname === "/artists" || pathname.startsWith("/artist/"),
    complaints: pathname === "/complaints",
    moderation: pathname === "/moderation",
    bookings: pathname === "/bookings",
    createPost: pathname === "/post/create" || /^\/post\/edit\//.test(pathname),
  };
}

const NavTabLink = ({
  to,
  active,
  onClick,
  className = "",
  children,
}: {
  to: string;
  active: boolean;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}) => (
  <Link
    to={to}
    onClick={onClick}
    className={`${navTabClassName()} ${className}`}
    aria-current={active ? "page" : undefined}
  >
    <span
      className={`${navTabUnderlineClass} ${navTabUnderlineWidth(active)}`}
    />
    <span className="relative z-10">{children}</span>
  </Link>
);

const UserBadge = ({
  username,
  avatar,
}: {
  username: string;
  avatar?: string;
}) => {
  const cls =
    "inline-flex items-center gap-2 rounded-full border border-primary/25 bg-secondary px-3 py-1.5 text-sm font-medium text-primary shadow-sm dark:border-primary/30 dark:bg-secondary-dark dark:text-primary-light";

  const inner = (
    <>
      {avatar ? (
        <img
          src={avatar}
          alt={username}
          className="h-6 w-6 rounded-full object-cover"
        />
      ) : (
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-[11px] font-semibold uppercase text-primary dark:bg-primary/30 dark:text-primary-light">
          {username.slice(0, 1)}
        </span>
      )}
      <span className="max-w-[9rem] truncate">{username}</span>
    </>
  );

  return (
    <Link
      to="/me"
      className={`${cls} transition-colors hover:border-primary/50 hover:bg-secondary/80 dark:hover:border-primary/50`}
    >
      {inner}
    </Link>
  );
};

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { accessToken, guestMode } = useAuthStore();
  const navActive = useNavActive();
  const { data, isLoading } = useGetApiUserMe({
    query: {
      retry: (failureCount, error) => {
        if (failureCount > 1) return false;
        if (axios.isAxiosError(error) && error.response?.status === 500) {
          return true;
        }
        return false;
      },
      refetchOnWindowFocus: false,
      enabled: !guestMode,
    },
  });
  const user = data?.data;
  const logout = useLogout();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`sticky top-0 z-40 flex items-center justify-between gap-3 border-b px-4 py-3 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow,padding] duration-300 sm:px-6 lg:px-8 ${
          scrolled
            ? "border-border/30 bg-surface/85 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.25)] dark:border-border-dark/35 dark:bg-surface-dark/85"
            : "border-transparent bg-surface/60 dark:bg-surface-dark/60"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            className="group flex items-center gap-2 rounded-lg outline-none ring-primary/40 transition-opacity hover:opacity-90 focus-visible:ring-2"
          >
            <span
              aria-hidden
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-hover text-base font-semibold text-white shadow-[0_6px_20px_-10px_rgba(164,143,122,0.8)] transition-transform duration-500 group-hover:-rotate-6"
            >
              G
            </span>
            <span className="gradient-text font-display text-xl font-semibold tracking-tight sm:text-2xl">
              GlowHub
            </span>
          </Link>
        </div>
        <div className="hidden items-center gap-1 lg:flex">
          <NavTabLink to="/artists" active={navActive.artists}>
            Візажисти
          </NavTabLink>
          <NavTabLink to="/blog" active={navActive.blog}>
            Блог
          </NavTabLink>
          <NavTabLink to="/about" active={navActive.about}>
            Про платформу
          </NavTabLink>
          {accessToken && user?.role === UserRole.admin && (
            <NavTabLink to="/complaints" active={navActive.complaints}>
              Скарги
            </NavTabLink>
          )}
          {accessToken && user?.role === UserRole.admin && (
            <NavTabLink to="/moderation" active={navActive.moderation}>
              Модерація
            </NavTabLink>
          )}
          {accessToken && user?.role === UserRole.writer && (
              <NavTabLink to="/bookings" active={navActive.bookings}>
                Записи
              </NavTabLink>
          )}
          {user?.username && accessToken ? (
            <div className="ml-1 flex items-center gap-2 pl-2">
              <UserBadge username={user.username} avatar={user.avatar} />
              <Button
                variant="outline"
                onClick={() => logout.mutate()}
                disabled={logout.status === "pending"}
                isLoading={logout.status === "pending"}
              >
                Вийти
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              className="px-3 py-2"
              onClick={() => navigate("/login")}
            >
              Увійти
            </Button>
          )}
          <ThemeSwitcher />
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitcher />
          <button
            type="button"
            className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center rounded-xl border border-border/30 bg-surface/80 text-text transition-all hover:border-primary/45 hover:text-primary dark:border-border-dark/40 dark:bg-surface-dark/80 dark:text-text-light dark:hover:text-primary-light"
            aria-label="Відкрити меню"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="mb-1 block h-0.5 w-5 rounded-full bg-current" />
            <span className="mb-1 block h-0.5 w-5 rounded-full bg-current" />
            <span className="block h-0.5 w-5 rounded-full bg-current" />
          </button>
        </div>
      </nav>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)}>
        <NavTabLink
          to="/artists"
          active={navActive.artists}
          onClick={() => setSidebarOpen(false)}
          className="w-full justify-start"
        >
          Візажисти
        </NavTabLink>
        <NavTabLink
          to="/blog"
          active={navActive.blog}
          onClick={() => setSidebarOpen(false)}
          className="w-full justify-start"
        >
          Блог
        </NavTabLink>
        <NavTabLink
          to="/about"
          active={navActive.about}
          onClick={() => setSidebarOpen(false)}
          className="w-full justify-start"
        >
          Про платформу
        </NavTabLink>
        {accessToken && user?.role === UserRole.admin && (
          <NavTabLink
            to="/complaints"
            active={navActive.complaints}
            onClick={() => setSidebarOpen(false)}
            className="w-full justify-start"
          >
            Скарги
          </NavTabLink>
        )}
        {accessToken && user?.role === UserRole.admin && (
          <NavTabLink
            to="/moderation"
            active={navActive.moderation}
            onClick={() => setSidebarOpen(false)}
            className="w-full justify-start"
          >
            Модерація
          </NavTabLink>
        )}
        {accessToken && user?.role === UserRole.writer && (
            <NavTabLink
              to="/bookings"
              active={navActive.bookings}
              onClick={() => setSidebarOpen(false)}
              className="w-full justify-start"
            >
              Записи
            </NavTabLink>
        )}
        {accessToken && !isLoading ? (
          <div className="mt-2 flex flex-col gap-3 border-t border-border/30 pt-4 dark:border-border-dark/40">
            <UserBadge username={user?.username || ""} avatar={user?.avatar} />
            <Button
              variant="outline"
              className="w-full justify-center"
              onClick={() => {
                logout.mutate();
                setSidebarOpen(false);
              }}
              disabled={logout.status === "pending"}
              isLoading={logout.status === "pending"}
            >
              Вийти
            </Button>
          </div>
        ) : isLoading && !guestMode ? (
          <div className="mt-2 flex justify-center py-4">
            <Loader size={24} />
          </div>
        ) : (
          <Button
            variant="primary"
            className="mt-2 w-full justify-center"
            onClick={() => {
              navigate("/login");
              setSidebarOpen(false);
            }}
          >
            Увійти
          </Button>
        )}
      </Sidebar>
    </>
  );
};

export default Navbar;
