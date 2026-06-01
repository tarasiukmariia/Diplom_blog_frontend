import MainLayout from "../../layouts/main/MainLayout";
import AnimateOnView from "../../components/AnimateOnView";
import Button from "../../components/ui/Button";
import { Link } from "react-router-dom";
import Seo from "../../components/Seo";
import { unsplash } from "../../constants/unsplashPlaceholders";
import { useScrollParallax, useMouseParallax } from "../../hooks/useParallax";

const stats = [
  { value: "50+", label: "Майстрів" },
  { value: "1000+", label: "Клієнтів" },
  { value: "200+", label: "Статей та гідів" },
  { value: "5+", label: "Спеціалізацій" },
];

const timeline = [
  {
    year: "2022",
    title: "Заснування платформи",
    body: "GlowHub розпочав роботу як простий блог про макіяж, де майстри могли ділитися знаннями та натхненням.",
  },
  {
    year: "2023",
    title: "Спільнота майстрів",
    body: "До платформи приєдналися перші десятки візажистів. Кожен отримав власну сторінку та можливість публікувати авторський контент.",
  },
  {
    year: "2024",
    title: "Система записів",
    body: "Запустили функцію запису на консультацію — тепер клієнти можуть напряму звертатися до обраного майстра.",
  },
  {
    year: "2025",
    title: "Розширення можливостей",
    body: "Додали портфоліо-галерею для кожного майстра, покращену систему пошуку та більше інструментів для роботи з клієнтами.",
  },
];

const values = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Спільнота",
    body: "Ми об'єднуємо талановитих майстрів і клієнтів, які цінують красу та якість.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      </svg>
    ),
    title: "Освіта",
    body: "Авторські статті та гіди від практикуючих майстрів — ділимося знаннями відкрито.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: "Довіра",
    body: "Кожен майстер на платформі — перевірений професіонал з реальним портфоліо.",
  },
];

const AboutMePage = () => {
  const coverParallax = useScrollParallax<HTMLDivElement>({ speed: 0.3, max: 60 });
  const imageStage = useMouseParallax<HTMLDivElement>({ strength: 8 });

  return (
    <MainLayout>
      <Seo
        title="Про платформу | GlowHub"
        description="GlowHub — платформа, що об'єднує талановитих візажистів та клієнтів. Дізнайтеся більше про нашу місію та цінності."
        image={unsplash.makeupPalette.w600}
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />

      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden border-b border-border/20 bg-surface py-14 dark:border-border-dark/25 dark:bg-surface-dark sm:py-20">
        <div className="page-hero-gradient pointer-events-none absolute inset-0 opacity-70" />
        <div aria-hidden className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-primary-light/30 blur-3xl dark:bg-primary/20" style={{ animation: "blob 16s ease-in-out infinite" }} />
        <div aria-hidden className="pointer-events-none absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-primary/15 blur-3xl" style={{ animation: "blob 20s ease-in-out infinite reverse" }} />
        <div className="relative z-[1] mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:px-8">
          <div>
            <AnimateOnView delay={0}>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-light/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary dark:border-primary/35 dark:bg-primary/15 dark:text-primary-light">
                Наша місія
              </p>
            </AnimateOnView>
            <AnimateOnView delay={80}>
              <h1 className="mb-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                <span className="gradient-text">Про GlowHub</span>
              </h1>
            </AnimateOnView>
            <AnimateOnView delay={140}>
              <p className="mb-8 max-w-xl text-lg leading-relaxed text-text-muted dark:text-text-muted-dark sm:text-xl">
                Ми створили платформу, де кожен талановитий візажист може знайти свого клієнта, а кожен клієнт — свого ідеального майстра. Красота — це спільна справа.
              </p>
            </AnimateOnView>
            <AnimateOnView delay={200}>
              <div className="flex flex-wrap gap-3">
                <Link to="/artists">
                  <Button className="rounded-full px-6">Знайти майстра</Button>
                </Link>
                <Link to="/blog">
                  <Button variant="outline" className="rounded-full px-6">
                    Читати блог
                  </Button>
                </Link>
              </div>
            </AnimateOnView>
          </div>

          <AnimateOnView delay={120} variant="scale">
            <div
              ref={imageStage.ref}
              className="relative mx-auto w-full max-w-sm lg:mx-0"
            >
              <div
                aria-hidden
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary-light/40 via-transparent to-primary/25 blur-2xl dark:from-primary/30 dark:to-primary-light/10"
                style={{
                  transform: `translate3d(${imageStage.coords.x * 0.4}px, ${imageStage.coords.y * 0.4}px, 0)`,
                  transition: "transform 400ms ease-out",
                }}
              />
              <div
                ref={coverParallax.ref}
                className="relative overflow-hidden rounded-3xl border-2 border-primary-light/50 shadow-2xl ring-4 ring-primary-light/15 dark:border-primary/40 dark:ring-primary/20"
                style={{
                  transform: `translate3d(${imageStage.coords.x * -0.35}px, ${imageStage.coords.y * -0.35}px, 0)`,
                  transition: "transform 500ms cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <img
                  src={unsplash.spaBeauty.w600}
                  alt="GlowHub — платформа для майстрів"
                  className="aspect-[4/5] w-full object-cover"
                  style={{
                    transform: `translateY(${coverParallax.offset * 0.25}px) scale(1.08)`,
                  }}
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              </div>

              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 hidden rotate-[3deg] rounded-2xl border border-primary/30 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-sm dark:border-primary/35 dark:bg-surface-dark/85 sm:block"
                style={{
                  transform: `translate3d(${imageStage.coords.x * 0.6 + 8}px, ${imageStage.coords.y * 0.6 - 16}px, 0) rotate(3deg)`,
                  transition: "transform 600ms cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">✨</span>
                  <div>
                    <p className="text-xs font-semibold text-primary dark:text-primary-light">
                      50+ майстрів
                    </p>
                    <p className="text-[11px] text-text-muted dark:text-text-muted-dark">
                      на платформі
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnView>
        </div>
      </section>

      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 bg-primary-light/20 px-4 py-14 dark:bg-primary/10 sm:py-16">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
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

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <AnimateOnView delay={0}>
              <div className="mb-10">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 dark:text-primary-light/80">
                  Наш шлях
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-primary dark:text-primary-light sm:text-4xl">
                  Як все починалося
                </h2>
              </div>
            </AnimateOnView>
            <div className="relative pl-6">
              <div
                aria-hidden
                className="absolute left-0 top-1 h-full w-px bg-gradient-to-b from-primary via-primary/50 to-transparent dark:from-primary-light"
              />
              {timeline.map((item, idx) => (
                <AnimateOnView key={item.year} delay={idx * 120} variant="slide-left">
                  <div className="relative mb-10 last:mb-0">
                    <div
                      aria-hidden
                      className="absolute -left-[1.375rem] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-surface dark:border-primary-light dark:bg-surface-dark"
                    />
                    <div className="mb-1 flex items-baseline gap-3">
                      <span className="font-display text-sm font-semibold text-primary dark:text-primary-light">
                        {item.year}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-text dark:text-text-light">
                        {item.title}
                      </h3>
                    </div>
                    <p className="leading-relaxed text-text-muted dark:text-text-muted-dark">
                      {item.body}
                    </p>
                  </div>
                </AnimateOnView>
              ))}
            </div>
          </div>

          <div>
            <AnimateOnView delay={80}>
              <div className="mb-10">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 dark:text-primary-light/80">
                  Що нас надихає
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-primary dark:text-primary-light sm:text-4xl">
                  Наші цінності
                </h2>
              </div>
            </AnimateOnView>
            <div className="flex flex-col gap-5">
              {values.map((item, idx) => (
                <AnimateOnView key={item.title} delay={160 + idx * 100} variant="slide-right">
                  <div className="group flex gap-4 rounded-2xl border border-border/25 bg-surface/80 p-5 shadow-sm ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md dark:border-border-dark/35 dark:bg-surface-dark/80 dark:ring-white/5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light/30 text-primary transition-transform duration-500 group-hover:-rotate-6 dark:bg-primary/20 dark:text-primary-light">
                      {item.icon}
                    </span>
                    <div>
                      <h3 className="mb-1 font-display text-lg font-semibold text-primary dark:text-primary-light">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </AnimateOnView>
              ))}
            </div>

            <AnimateOnView delay={400}>
              <div className="mt-8 overflow-hidden rounded-2xl border border-border/25 bg-secondary/40 p-6 dark:border-border-dark/35 dark:bg-primary/5">
                <p className="font-display text-lg font-medium italic leading-relaxed text-text dark:text-text-light">
                  «Ми віримо, що кожен заслуговує знайти свого майстра, а кожен майстер — своїх клієнтів. GlowHub — місце, де це стає можливим.»
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-hover text-sm font-semibold text-white">
                    G
                  </span>
                  <span className="text-sm font-medium text-primary dark:text-primary-light">
                    Команда GlowHub
                  </span>
                </div>
              </div>
            </AnimateOnView>
          </div>
        </div>
      </section>

      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden border-t border-border/20 bg-surface px-4 py-16 text-center dark:border-border-dark/30 dark:bg-surface-dark">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse at top, color-mix(in srgb, var(--color-primary-light) 40%, transparent), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl">
          <AnimateOnView delay={0}>
            <h2 className="mb-4 font-display text-3xl font-semibold tracking-tight text-primary dark:text-primary-light sm:text-4xl">
              Приєднуйтесь до нас
            </h2>
          </AnimateOnView>
          <AnimateOnView delay={100}>
            <p className="mb-8 text-lg text-text-muted dark:text-text-muted-dark">
              Ви майстер? Зареєструйтеся та створіть власне портфоліо. Шукаєте майстра? Знайдіть його прямо зараз.
            </p>
          </AnimateOnView>
          <AnimateOnView delay={180}>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/artists">
                <Button className="rounded-full px-8" size="lg">
                  Знайти візажиста
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" className="rounded-full px-8" size="lg">
                  Стати майстром
                </Button>
              </Link>
            </div>
          </AnimateOnView>
        </div>
      </section>
    </MainLayout>
  );
};

export default AboutMePage;
