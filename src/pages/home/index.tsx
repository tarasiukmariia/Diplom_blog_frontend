import MainLayout from "../../layouts/main/MainLayout";
import { Link } from "react-router-dom";
import PostCard from "../../components/PostCard";
import Button from "../../components/ui/Button";
import AnimateOnView from "../../components/AnimateOnView";
import Seo from "../../components/Seo";

const featuredPosts = [
  {
    title: "10 Trendy Makeup Looks for 2025",
    excerpt:
      "Дізнайтеся про найгарячіші тренди макіяжу цього року та як їх повторити вдома!",
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    href: "/post/post-1",
    author: "Олена",
    date: "2025-09-10",
  },
  {
    title: "Поради для ідеальної шкіри",
    excerpt:
      "Секрети догляду за шкірою від професійного візажиста. Що потрібно знати кожній дівчині?",
    imageUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    href: "/post/post-2",
    author: "Олена",
    date: "2025-09-08",
  },
  {
    title: "Мій улюблений макіяж на кожен день",
    excerpt:
      "Покрокова інструкція для створення природного та стійкого макіяжу на щодень.",
    imageUrl:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
    href: "/post/post-3",
    author: "Олена",
    date: "2025-09-05",
  },
];

const HomePage = () => {
  return (
    <MainLayout>
      <Seo
        title="Головна | Блог візажиста Марії"
        description="Натхнення, поради та тренди макіяжу від професіонала. Відкрийте для себе світ краси разом з Марією!"
        image="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section className="relative bg-surface dark:bg-surface-dark min-h-[60vh] flex flex-col justify-center items-center text-center py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-light/30 to-transparent pointer-events-none" />
        <AnimateOnView delay={0}>
          <h1 className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary mb-6 drop-shadow-lg">
            Блог візажиста
          </h1>
        </AnimateOnView>
        <AnimateOnView delay={100}>
          <p className="relative text-lg sm:text-xl md:text-2xl text-text-muted dark:text-text-muted-dark max-w-2xl mx-auto mb-8">
            Натхнення, поради та тренди макіяжу від професіонала. Відкрийте для
            себе світ краси разом зі мною!
          </p>
        </AnimateOnView>
        <AnimateOnView delay={200}>
          <Link to="/blog">
            <Button className="rounded-full px-8 py-3">Перейти до блогу</Button>
          </Link>
        </AnimateOnView>
      </section>
      <section className="max-w-5xl mx-auto py-16 px-4 grid md:grid-cols-2 gap-12 items-center">
        <AnimateOnView delay={0}>
          <img
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80"
            alt="Makeup Artist"
            className="rounded-3xl shadow-xl w-full object-cover h-80 md:h-96 border-4 border-primary-light"
          />
        </AnimateOnView>
        <AnimateOnView delay={150}>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
              Про мене
            </h2>
            <p className="text-text text-lg mb-4 dark:text-text-muted-dark">
              Привіт! Я Олена, професійний візажист з 8-річним досвідом. Моя
              місія — допомогти кожній жінці відчути себе впевненою та красивою.
              У цьому блозі я ділюся секретами, лайфхаками та натхненням для
              створення ідеального образу.
            </p>
            <ul className="text-text-muted dark:text-text-muted-dark list-disc pl-5 space-y-1">
              <li>Покрокові гіди та туторіали</li>
              <li>Огляди косметики</li>
              <li>Поради для різних типів шкіри</li>
              <li>Тренди та натхнення</li>
            </ul>
          </div>
        </AnimateOnView>
      </section>
      <section className="bg-primary-light/30 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimateOnView delay={0}>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8 text-center">
              Останні пости
            </h2>
          </AnimateOnView>
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {featuredPosts.map((post, idx) => (
              <AnimateOnView key={post.href} delay={idx * 100}>
                <PostCard
                  title={post.title}
                  excerpt={post.excerpt}
                  author={post.author}
                  href={post.href}
                  imageUrl={post.imageUrl}
                  date={post.date}
                />
              </AnimateOnView>
            ))}
          </div>
          <div className="text-center mt-10">
            <AnimateOnView delay={200}>
              <Link to="/blog">
                <Button className="rounded-full px-8 py-3">
                  Дивитися всі пости
                </Button>
              </Link>
            </AnimateOnView>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default HomePage;
