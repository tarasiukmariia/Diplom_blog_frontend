import Seo from "../components/Seo";
import MainLayout from "../layouts/main/MainLayout";
import Button from "../components/ui/Button";
import AnimateOnView from "../components/AnimateOnView";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <MainLayout>
      <Seo
        title="Сторінка не знайдена | Блог візажиста Марії"
        description="Сторінка, яку ви шукаєте, не існує. Поверніться на головну або скористайтеся меню."
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <div className="relative flex min-h-[72vh] flex-col items-center justify-center overflow-hidden px-4 text-center">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-primary-light/25 blur-3xl dark:bg-primary/15"
          style={{ animation: "blob 16s ease-in-out infinite" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-1/4 h-60 w-60 rounded-full bg-primary/15 blur-3xl dark:bg-primary-light/10"
          style={{ animation: "blob 20s ease-in-out infinite reverse" }}
        />
        <AnimateOnView delay={0} variant="scale">
          <div className="mb-6 select-none font-display text-[8rem] font-semibold leading-none tracking-tight sm:text-[11rem]">
            <span className="gradient-text">404</span>
          </div>
        </AnimateOnView>
        <AnimateOnView delay={120}>
          <h1 className="mb-4 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl dark:text-primary-light">
            Сторінка не знайдена
          </h1>
        </AnimateOnView>
        <AnimateOnView delay={200}>
          <p className="mb-10 max-w-md text-lg leading-relaxed text-text-muted dark:text-text-muted-dark">
            Схоже, ця сторінка існує лише у нашій уяві. Можливо, вона була
            видалена або ви помилилися адресою.
          </p>
        </AnimateOnView>
        <AnimateOnView delay={280}>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Link to="/">
              <Button className="rounded-full px-8" size="lg">
                На головну
              </Button>
            </Link>
            <Link to="/blog">
              <Button variant="outline" className="rounded-full px-8" size="lg">
                До блогу
              </Button>
            </Link>
          </div>
        </AnimateOnView>
      </div>
    </MainLayout>
  );
};

export default NotFoundPage;
