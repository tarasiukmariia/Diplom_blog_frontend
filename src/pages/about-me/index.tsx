import MainLayout from "../../layouts/main/MainLayout";
import AnimateOnView from "../../components/AnimateOnView";
import Button from "../../components/ui/Button";
import { Link } from "react-router-dom";
import Seo from "../../components/Seo";

const AboutMePage = () => {
  return (
    <MainLayout>
      <Seo
        title="Про мене | Візажист Марія"
        description="Дізнайтеся більше про Марію — професійного візажиста з 8-річним досвідом, її історію, цінності та підхід до краси."
        image="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80"
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section className="relative bg-surface dark:bg-surface-dark min-h-[60vh] flex flex-col justify-center items-center text-center py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-light/30 to-transparent pointer-events-none" />
        <AnimateOnView delay={0}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary mb-6 drop-shadow-lg">
            Про мене
          </h1>
        </AnimateOnView>
        <AnimateOnView delay={100}>
          <p className="text-lg sm:text-xl md:text-2xl text-text-muted dark:text-text-muted-dark max-w-2xl mx-auto mb-8">
            Привіт! Я Марія, професійний візажист з 8-річним досвідом. Я обожнюю створювати красу та ділитися своїми знаннями з іншими. Моя мета — допомогти кожній жінці відчути себе впевненою, стильною та щасливою.
          </p>
        </AnimateOnView>
        <AnimateOnView delay={200}>
          <img
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80"
            alt="Марія — візажист"
            className="rounded-3xl shadow-xl w-full max-w-md object-cover h-80 md:h-96 border-4 border-primary-light mx-auto mb-8"
          />
        </AnimateOnView>
        <AnimateOnView delay={300}>
          <div className="max-w-2xl mx-auto text-text dark:text-text-light text-lg text-left bg-white/70 dark:bg-surface-dark/80 rounded-2xl p-8 shadow-lg mt-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Моя історія</h2>
            <p className="mb-4">
              З дитинства мене захоплював світ мистецтва та краси. Я навчалася у провідних майстрів, відвідувала майстер-класи та постійно вдосконалювала свої навички. Зараз я працюю з клієнтами різного віку, проводжу навчання та ділюся своїм досвідом у блозі.
            </p>
            <ul className="list-disc pl-5 text-text-muted dark:text-text-muted-dark space-y-1 mb-4">
              <li>8+ років досвіду у сфері макіяжу</li>
              <li>Понад 500 задоволених клієнтів</li>
              <li>Авторка десятків туторіалів та гідів</li>
              <li>Постійне навчання та розвиток</li>
            </ul>
            <p>
              Я вірю, що макіяж — це не просто зовнішність, а спосіб самовираження та любові до себе. Запрошую вас у світ краси разом зі мною!
            </p>
          </div>
        </AnimateOnView>
        <AnimateOnView delay={400}>
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link to="/blog">
              <Button className="rounded-full px-8 py-3">Читати блог</Button>
            </Link>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="rounded-full px-8 py-3">Instagram</Button>
            </a>
          </div>
        </AnimateOnView>
      </section>
    </MainLayout>
  );
};

export default AboutMePage;