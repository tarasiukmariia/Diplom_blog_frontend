import Seo from "../components/Seo";
import MainLayout from "../layouts/main/MainLayout";
import Button from "../components/ui/Button";

const NotFoundPage = () => {
  return (
    <MainLayout>
      <Seo
        title="Сторінка не знайдена | Блог візажиста Марії"
        description="Сторінка, яку ви шукаєте, не існує. Поверніться на головну або скористайтеся меню."
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h1 className="text-5xl font-extrabold text-primary mb-6">Сторінка не знайдена</h1>
        <p className="text-lg text-text-muted dark:text-text-muted-dark mb-8 max-w-xl">
          Сторінка, яку ви шукаєте, не існує. Можливо, вона була видалена або ви ввели неправильну адресу.
        </p>
        <a href="/">
          <Button className="rounded-full px-8 py-3">На головну</Button>
        </a>
      </div>
    </MainLayout>
  );
};

export default NotFoundPage;