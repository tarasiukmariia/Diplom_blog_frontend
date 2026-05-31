import MainLayout from "../../layouts/main/MainLayout";
import { Link } from "react-router-dom";
import PostCard from "../../components/PostCard";
import Button from "../../components/ui/Button";
import AnimateOnView from "../../components/AnimateOnView";
import Seo from "../../components/Seo";
import { useGetApiPosts } from "../../api/posts/posts";
import type { Post } from "../../api/blogAPI.schemas";
import Loader from "../../components/ui/Loader";
import { unsplash } from "../../constants/unsplashPlaceholders";
import { useScrollParallax, useMouseParallax } from "../../hooks/useParallax";

const stats = [
  { value: "8+", label: "років досвіду" },
  { value: "500+", label: "щасливих клієнтів" },
  { value: "150+", label: "авторських гідів" },
  { value: "40+", label: "тренд-репортів" },
];

const valueProps = [
  {
    title: "Покрокові гіди",
    description:
      "Детальні туторіали з відео та фото для кожного етапу макіяжу.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      </svg>
    ),
  },
  {
    title: "Огляди косметики",
    description: "Чесні думки про продукти — від бюджетних до лакшері-лімітованих.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="m12 2 3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
      </svg>
    ),
  },
  {
    title: "Догляд за шкірою",
    description: "Спеціалізовані поради для різних типів шкіри й потреб.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 2a7 7 0 0 0-7 7c0 3 2 6 7 13 5-7 7-10 7-13a7 7 0 0 0-7-7Z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Тренди сезону",
    description: "Що зараз у моді — з подіумів, редакторів і TikTok.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3 17 9 11l4 4 8-8" />
        <path d="M14 7h7v7" />
      </svg>
    ),
  },
];

const HomePage = () => {
  const {
    data: response,
    isLoading,
    error,
  } = useGetApiPosts({
    limit: 3,
    sort: "date-desc",
  });

  const posts = response?.data.posts || [];

  const heroImage = useScrollParallax<HTMLDivElement>({ speed: 0.35, max: 90 });
  const heroStage = useMouseParallax<HTMLDivElement>({ strength: 10 });

  return (
    <MainLayout>
      <Seo
        title="Головна | Блог візажиста Марії"
        description="Натхнення, поради та тренди макіяжу від професіонала. Відкрийте для себе світ краси разом з Марією!"
        image={unsplash.makeupFlatlay.og}
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section
        ref={heroStage.ref}
        className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden border-b border-border/20 bg-surface dark:border-border-dark/25 dark:bg-surface-dark"
      >
        <div className="page-hero-gradient absolute inset-0 pointer-events-none" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.32] dark:opacity-[0.2]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23A48F7A' fill-opacity='0.12'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-primary-light/35 blur-3xl dark:bg-primary/25"
          style={{
            transform: `translate3d(${heroStage.coords.x * 0.7}px, ${heroStage.coords.y * 0.7}px, 0)`,
            animation: "blob 18s ease-in-out infinite",
            transition: "transform 400ms ease-out",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-primary/20 blur-3xl dark:bg-primary-light/15"
          style={{
            transform: `translate3d(${heroStage.coords.x * -0.6}px, ${heroStage.coords.y * -0.6}px, 0)`,
            animation: "blob 22s ease-in-out infinite reverse",
            transition: "transform 400ms ease-out",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:gap-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:py-24">
          <div className="text-center lg:text-left">
            <AnimateOnView delay={0}>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-light/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary shadow-sm dark:border-primary/35 dark:bg-primary/15 dark:text-primary-light">
                <span
                  aria-hidden
                  className="inline-flex h-2 w-2 rounded-full bg-primary"
                  style={{ animation: "tickerPulse 2.4s ease-out infinite" }}
                />
                Візаж · Натхнення · Блог
              </p>
            </AnimateOnView>
            <AnimateOnView delay={80}>
              <h1 className="mb-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
                <span className="gradient-text">Блог візажиста</span>
              </h1>
            </AnimateOnView>
            <AnimateOnView delay={140}>
              <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-text-muted sm:text-xl lg:mx-0 dark:text-text-muted-dark">
                Натхнення, поради та тренди макіяжу від професіонала. Відкрийте
                для себе світ краси разом зі мною!
              </p>
            </AnimateOnView>
            <AnimateOnView delay={200}>
              <p className="mb-10 text-center text-sm font-medium tracking-[0.22em] text-text-muted dark:text-text-muted-dark lg:text-left">
                ГІДИ · ОГЛЯДИ · ДОГЛЯД · ТРЕНДИ
              </p>
            </AnimateOnView>
            <AnimateOnView delay={260}>
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <Link to="/blog">
                  <Button
                    size="lg"
                    className="rounded-full px-8 shadow-md"
                    rightIcon={
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    }
                  >
                    Перейти до блогу
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="rounded-full px-8">
                    Познайомитись
                  </Button>
                </Link>
              </div>
            </AnimateOnView>
          </div>

          <AnimateOnView delay={120} variant="scale">
            <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
              <div
                aria-hidden
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary-light/40 via-transparent to-primary/25 blur-2xl dark:from-primary/30 dark:to-primary-light/10"
                style={{
                  transform: `translate3d(${heroStage.coords.x * 0.3}px, ${heroStage.coords.y * 0.3}px, 0)`,
                  transition: "transform 400ms ease-out",
                }}
              />
              <div
                ref={heroImage.ref}
                className="relative rotate-1 overflow-hidden rounded-3xl border-2 border-primary-light/50 shadow-2xl ring-4 ring-primary-light/15 dark:border-primary/40 dark:ring-primary/20"
                style={{
                  transform: `translate3d(${heroStage.coords.x * -0.4}px, ${heroStage.coords.y * -0.4 + heroImage.offset * 0.35}px, 0) rotate(1deg)`,
                  transition: "transform 500ms cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <img
                  src={unsplash.makeupFlatlay.hero}
                  alt="Косметика та макіяж"
                  width={1920}
                  height={2400}
                  decoding="async"

                  className="aspect-[4/5] w-full scale-[1.06] object-cover sm:aspect-[5/6]"
                  style={{
                    transform: `translateY(${heroImage.offset * 0.1}px)`,
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
                />
              </div>
              <div className="absolute -bottom-4 -left-2 hidden w-40 rotate-[-6deg] overflow-hidden rounded-2xl border-2 border-white/80 shadow-xl dark:border-border-dark/60 sm:block">
                <img
                  src={unsplash.artistPortrait.heroAccent}
                  alt=""
                  width={1000}
                  height={750}
                  decoding="async"
                  className="h-32 w-full object-cover"
                />
              </div>
              <div
                aria-hidden
                className="absolute -right-2 top-4 hidden rotate-[6deg] rounded-2xl border border-primary/40 bg-white/85 px-4 py-3 text-sm shadow-xl backdrop-blur-sm dark:border-primary/40 dark:bg-surface-dark/80 sm:block"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary dark:bg-primary/25 dark:text-primary-light">
                    ★
                  </span>
                  <div>
                    <p className="font-semibold text-primary dark:text-primary-light">
                      4.9/5
                    </p>
                    <p className="text-[11px] text-text-muted dark:text-text-muted-dark">
                      Оцінка читачів
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnView>
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-y-6 border-t border-border/20 px-4 py-10 sm:grid-cols-4 sm:px-6 lg:px-8 dark:border-border-dark/30">
          {stats.map((stat, idx) => (
            <AnimateOnView key={stat.label} delay={80 + idx * 80}>
              <div className="text-center">
                <p className="gradient-text font-display text-3xl font-semibold sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-text-muted dark:text-text-muted-dark">
                  {stat.label}
                </p>
              </div>
            </AnimateOnView>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl items-center gap-14 px-4 py-20 md:grid-cols-2 md:gap-16">
        <AnimateOnView delay={0} variant="slide-right">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-primary-light/50 via-transparent to-primary/20 blur-2xl" />
            <img
              src={unsplash.cosmeticsArrangement.showcase}
              alt="Косметика та аксесуари для макіяжу"
              width={1600}
              height={1200}
              decoding="async"
              className="h-80 w-full rounded-3xl border-2 border-primary-light/60 object-cover shadow-xl ring-4 ring-primary-light/20 md:h-96"
            />
          </div>
        </AnimateOnView>
        <AnimateOnView delay={150} variant="slide-left">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 dark:text-primary-light/80">
              Про автора
            </p>
            <h2 className="mb-4 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl dark:text-primary-light">
              Привіт, я Марія
            </h2>
            <p className="mb-4 text-lg leading-relaxed text-text dark:text-text-muted-dark">
              Професійний візажист з 8-річним досвідом. Моя місія — допомогти
              кожній жінці відчути себе впевненою та красивою. У цьому блозі я
              ділюся секретами, лайфхаками та натхненням для створення
              ідеального образу.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-text-muted marker:text-primary dark:text-text-muted-dark dark:marker:text-primary-light">
              <li>Покрокові гіди та туторіали</li>
              <li>Чесні огляди косметики</li>
              <li>Поради для різних типів шкіри</li>
              <li>Тренди та натхнення</li>
            </ul>
            <div className="mt-6">
              <Link to="/about">
                <Button variant="outline" className="rounded-full px-6">
                  Дізнатися більше
                </Button>
              </Link>
            </div>
          </div>
        </AnimateOnView>
      </section>

      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 bg-primary-light/25 px-4 py-20 dark:bg-primary/10">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          aria-hidden
          style={{
            background:
              "radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--color-primary) 20%, transparent), transparent 60%), radial-gradient(circle at 80% 80%, color-mix(in srgb, var(--color-primary-light) 30%, transparent), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl">
          <AnimateOnView delay={0}>
            <h2 className="mb-4 text-center font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl dark:text-primary-light">
              Чому варто підписатися
            </h2>
          </AnimateOnView>
          <AnimateOnView delay={80}>
            <p className="mx-auto mb-14 max-w-2xl text-center text-text-muted dark:text-text-muted-dark">
              Ексклюзивні гіди, розпакування новинок та поради, зібрані з років
              практики у красивому, дбайливо продуманому форматі.
            </p>
          </AnimateOnView>
          <div className="grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valueProps.map((item, idx) => (
              <AnimateOnView key={item.title} delay={idx * 120} variant="slide-up">
                <div className="group flex h-full flex-col gap-3 rounded-2xl border border-border/25 bg-surface/85 p-6 shadow-sm ring-1 ring-black/5 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg dark:border-border-dark/35 dark:bg-surface-dark/85 dark:ring-white/5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light/30 text-primary transition-transform duration-500 group-hover:-rotate-6 dark:bg-primary/20 dark:text-primary-light">
                    {item.icon}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-primary dark:text-primary-light">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">
                    {item.description}
                  </p>
                </div>
              </AnimateOnView>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <AnimateOnView delay={0}>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 dark:text-primary-light/80">
                Свіжий контент
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl dark:text-primary-light">
                Останні пости
              </h2>
            </div>
          </AnimateOnView>
          <AnimateOnView delay={120}>
            <Link
              to="/blog"
              className="animated-link text-sm font-semibold text-primary transition-colors hover:text-primary-hover dark:text-primary-light"
            >
              Усі публікації →
            </Link>
          </AnimateOnView>
        </div>
        {isLoading ? (
          <div className="flex justify-center">
            <Loader />
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-dashed border-error/40 bg-error/5 p-8 text-center text-error">
            Не вдалося завантажити пости. Спробуйте пізніше.
          </div>
        ) : (
          <div className="grid auto-rows-fr grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post: Post, idx: number) => (
              <AnimateOnView key={post.slug} delay={idx * 100}>
                <PostCard
                  title={post.title || "Без назви"}
                  excerpt={post.excerpt || "Опис відсутній"}
                  author={post.author?.username || "Автор невідомий"}
                  href={`/post/${post.slug}`}
                  imageUrl={post.imageUrl}
                  date={
                    post.date
                      ? new Date(post.date).toLocaleDateString()
                      : "Дата невідома"
                  }
                />
              </AnimateOnView>
            ))}
          </div>
        )}
        <div className="mt-14 text-center">
          <AnimateOnView delay={200}>
            <Link to="/blog">
              <Button className="rounded-full px-8 shadow-md">
                Дивитися всі пости
              </Button>
            </Link>
          </AnimateOnView>
        </div>
      </section>

      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden border-t border-border/20 bg-surface py-16 dark:border-border-dark/30 dark:bg-surface-dark">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse at top, color-mix(in srgb, var(--color-primary-light) 40%, transparent), transparent 60%)",
          }}
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center sm:px-6">
          <AnimateOnView delay={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-light/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary dark:border-primary/35 dark:bg-primary/15 dark:text-primary-light">
              Відгук
            </span>
          </AnimateOnView>
          <AnimateOnView delay={120}>
            <p className="font-display text-2xl font-medium leading-relaxed text-text sm:text-3xl dark:text-text-light">
              «Марія пояснює техніки так, що їх можна повторити вдома —
              раптово макіяж перестав бути страшним, а став творчістю.»
            </p>
          </AnimateOnView>
          <AnimateOnView delay={200}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-hover text-sm font-semibold text-white">
                А
              </span>
              <div className="text-left">
                <p className="font-semibold text-primary dark:text-primary-light">
                  Анна К.
                </p>
                <p className="text-xs text-text-muted dark:text-text-muted-dark">
                  Постійна читачка
                </p>
              </div>
            </div>
          </AnimateOnView>
        </div>
      </section>
    </MainLayout>
  );
};

export default HomePage;
