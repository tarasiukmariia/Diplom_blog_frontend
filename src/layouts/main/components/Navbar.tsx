import { useState } from "react";
import { Link } from "react-router-dom";
import ThemeSwitcher from "../../../components/ThemeSwitcher";
import Button from "../../../components/ui/Button";
import Sidebar from "../../../components/Sidebar";
import { useGetApiUserMe } from "../../../api/users/users";
import { useAuthStore } from "../../../store/auth";
import { useLogout } from "../../../hooks/useLogout";
import Loader from "../../../components/ui/Loader";
import axios from "axios";
import { UserRole } from "../../../api/blogAPI.schemas";

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { accessToken, guestMode } = useAuthStore();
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

  return (
    <nav className="bg-surface shadow-md py-4 px-6 flex items-center justify-between dark:bg-surface-dark">
      <div className="flex items-center">
        <Link to="/">
          <div className="text-2xl font-bold text-primary dark:text-primary">
            MyBlog
          </div>
        </Link>
      </div>
      <div className="hidden lg:flex space-x-2 items-center">
        <Link to="/blog">
          <Button variant="ghost" className="px-3 py-2">
            Блог
          </Button>
        </Link>
        <Link to="/about">
          <Button variant="ghost" className="px-3 py-2">
            Про мене
          </Button>
        </Link>
        <Link to="/gallery">
          <Button variant="ghost" className="px-3 py-2">
            Галерея
          </Button>
        </Link>
        {accessToken && user?.role === UserRole.admin && (
          <Link to="/complaints">
            <Button variant="ghost" className="px-3 py-2">
              Скарги
            </Button>
          </Link>
        )}
        {accessToken &&
          (user?.role === UserRole.writer || user?.role === UserRole.admin) && (
            <Link to="/post/create">
              <Button variant="ghost" className="px-3 py-2">
                Створити пост
              </Button>
            </Link>
          )}
        {user?.username && accessToken ? (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-primary dark:text-primary bg-secondary dark:bg-secondary-dark px-3 py-1 rounded-lg shadow-md border border-primary/20">
              {user.username}
            </span>
            <Button
              variant="outline"
              onClick={() => logout.mutate()}
              disabled={logout.status === "pending"}
            >
              {logout.status === "pending" ? <Loader size={16} /> : "Вийти"}
            </Button>
          </div>
        ) : (
          <Link to="/login">
            <Button variant="outline" className="px-3 py-2">
              Увійти
            </Button>
          </Link>
        )}
        {!sidebarOpen && <ThemeSwitcher />}
      </div>
      <div className="lg:hidden flex items-center">
        <Button
          variant="ghost"
          className="p-2 flex flex-col justify-center items-center w-10 h-10"
          aria-label="Відкрити меню"
          onClick={() => setSidebarOpen(true)}
        >
          <span className="block w-6 h-0.5 bg-primary mb-1 rounded"></span>
          <span className="block w-6 h-0.5 bg-primary mb-1 rounded"></span>
          <span className="block w-6 h-0.5 bg-primary rounded"></span>
        </Button>
      </div>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)}>
        <Link to="/blog" onClick={() => setSidebarOpen(false)}>
          <Button variant="ghost" className="w-full justify-start">
            Блог
          </Button>
        </Link>
        <Link to="/about" onClick={() => setSidebarOpen(false)}>
          <Button variant="ghost" className="w-full justify-start">
            Про мене
          </Button>
        </Link>
        <Link to="/gallery" onClick={() => setSidebarOpen(false)}>
          <Button variant="ghost" className="w-full justify-start">
            Галерея
          </Button>
        </Link>
        {accessToken && user?.role === UserRole.admin && (
          <Link to="/complaints" onClick={() => setSidebarOpen(false)}>
            <Button variant="ghost" className="w-full justify-start">
              Скарги
            </Button>
          </Link>
        )}
        {accessToken &&
          (user?.role === UserRole.writer || user?.role === UserRole.admin) && (
            <Link to="/post/create" onClick={() => setSidebarOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Створити пост
              </Button>
            </Link>
          )}
        {accessToken && !isLoading ? (
          <div className="flex flex-col space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => {
                logout.mutate();
                setSidebarOpen(false);
              }}
              disabled={logout.status === "pending"}
            >
              {logout.status === "pending" ? <Loader size={16} /> : "Вийти"}
            </Button>
            <span className="text-sm text-primary dark:text-primary bg-secondary dark:bg-secondary-dark px-3 py-1 rounded-lg shadow-md border border-primary/20 text-center">
              {user?.username || ""}
            </span>
          </div>
        ) : (
          <Link to="/login" onClick={() => setSidebarOpen(false)}>
            <Button variant="primary" className="w-full justify-start">
              Увійти
            </Button>
          </Link>
        )}
        {sidebarOpen && <ThemeSwitcher />}
      </Sidebar>
    </nav>
  );
};

export default Navbar;
