import { Link } from "react-router-dom";
import MainLayout from "../../layouts/main/MainLayout";
import AnimateOnView from "../../components/AnimateOnView";
import Seo from "../../components/Seo";
import Loader from "../../components/ui/Loader";
import { useGetApiArtists } from "../../api/artists/artists";
import { useGetApiUserMe } from "../../api/users/users";
import { useAuthStore } from "../../store/auth";
import type { User } from "../../api/blogAPI.schemas";

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const ArtistCard = ({ artist }: { artist: User }) => (
  <AnimateOnView variant="scale">
    <Link
      to={`/artist/${artist.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-border/25 bg-surface shadow-sm ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl dark:border-border-dark/35 dark:bg-surface-dark dark:ring-white/5"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-primary-light/10 dark:bg-primary/10">
        {artist.avatar ? (
          <img
            src={artist.avatar}
            alt={artist.username}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-hover text-3xl font-semibold text-white shadow-lg">
              {artist.username?.slice(0, 1).toUpperCase()}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h2 className="font-display text-xl font-semibold text-text transition-colors group-hover:text-primary dark:text-text-light dark:group-hover:text-primary-light">
            {artist.username}
          </h2>
          {artist.specializations && artist.specializations.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {artist.specializations.slice(0, 3).map((spec) => (
                <span
                  key={spec}
                  className="rounded-full border border-primary/20 bg-primary-light/20 px-2.5 py-0.5 text-xs font-medium text-primary dark:border-primary/30 dark:bg-primary/15 dark:text-primary-light"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}
        </div>

        {artist.bio && (
          <p className="line-clamp-3 text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">
            {artist.bio}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-sm font-medium text-primary transition-colors group-hover:text-primary-hover dark:text-primary-light">
            Переглянути профіль →
          </span>
          {artist.socialLinks?.instagram && (
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/30 bg-secondary/50 text-text-muted transition-all hover:border-primary/40 hover:text-primary dark:border-border-dark/40 dark:bg-secondary-dark/50 dark:text-text-muted-dark dark:hover:text-primary-light">
              <InstagramIcon />
            </span>
          )}
        </div>
      </div>
    </Link>
  </AnimateOnView>
);

const ArtistsPage = () => {
  const { guestMode } = useAuthStore();
  const { data, isLoading } = useGetApiArtists();
  const { data: meData } = useGetApiUserMe({
    query: { enabled: !guestMode, refetchOnWindowFocus: false },
  });
  const me = meData?.data;
  const artists = (data?.data || []).filter((a) => a.role === "writer" && a.id !== me?.id);

  return (
    <MainLayout>
      <Seo
        title="Візажисти | GlowHub"
        description="Знайдіть свого ідеального візажиста на платформі GlowHub. Портфоліо, спеціалізації та запис на консультацію."
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />

      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden border-b border-border/20 bg-surface py-14 text-center dark:border-border-dark/25 dark:bg-surface-dark sm:py-20">
        <div className="page-hero-gradient pointer-events-none absolute inset-0 opacity-70" />
        <div aria-hidden className="pointer-events-none absolute -left-14 top-1/3 h-64 w-64 rounded-full bg-primary-light/30 blur-3xl dark:bg-primary/20" style={{ animation: "blob 18s ease-in-out infinite" }} />
        <div aria-hidden className="pointer-events-none absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-primary/18 blur-3xl" style={{ animation: "blob 22s ease-in-out infinite reverse" }} />
        <div className="relative z-[1] mx-auto max-w-3xl px-4 sm:px-6">
          <AnimateOnView delay={0}>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-light/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary dark:border-primary/35 dark:bg-primary/15 dark:text-primary-light">
              Наші майстри
            </p>
          </AnimateOnView>
          <AnimateOnView delay={80}>
            <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              <span className="gradient-text">Візажисти</span>
            </h1>
          </AnimateOnView>
          <AnimateOnView delay={150}>
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-text-muted dark:text-text-muted-dark">
              Відкрийте для себе талановитих візажистів нашої платформи. Перегляньте їхні портфоліо та запишіться на консультацію.
            </p>
          </AnimateOnView>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader size={40} />
          </div>
        ) : artists.length === 0 ? (
          <AnimateOnView>
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border/40 py-20 text-center dark:border-border-dark/50">
              <p className="text-lg text-text-muted dark:text-text-muted-dark">
                Поки немає зареєстрованих візажистів
              </p>
            </div>
          </AnimateOnView>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {artists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default ArtistsPage;
