import { useCallback, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import MainLayout from "../../layouts/main/MainLayout";
import AnimateOnView from "../../components/AnimateOnView";
import Seo from "../../components/Seo";
import Loader from "../../components/ui/Loader";
import Popup from "../../components/ui/Popup";
import Button from "../../components/ui/Button";
import TextField from "../../components/ui/TextField";
import BookingForm from "../../components/BookingForm";
import PostCard from "../../components/PostCard";
import { useGetApiArtistById, usePutApiArtistsMe, getGetApiArtistByIdQueryKey } from "../../api/artists/artists";
import { useGetApiGallery, usePostApiGalleryUpload, useDeleteApiGalleryId } from "../../api/gallery/gallery";
import { useGetApiPosts } from "../../api/posts/posts";
import { getGetApiUserMeQueryKey, useGetApiUserMe, usePutApiUserMeAvatar } from "../../api/users/users";
import {
  getGetApiSubscriptionsArtistIdMeQueryKey,
  useGetApiSubscriptionsMe,
  useDeleteApiSubscriptionsArtistId,
  useGetApiSubscriptionsArtistIdMe,
  usePostApiSubscriptionsArtistId,
} from "../../api/subscriptions/subscriptions";
import { useAuthStore } from "../../store/auth";
import { useLogout } from "../../hooks/useLogout";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { UserRole, type SubscriptionArtist, type User } from "../../api/blogAPI.schemas";

const profileSchema = z.object({
  bio: z.string().optional(),
  specializations: z.string().optional(),
  instagram: z.string().url({ message: "Введіть коректне посилання" }).optional().or(z.literal("")),
  facebook: z.string().url({ message: "Введіть коректне посилання" }).optional().or(z.literal("")),
  tiktok: z.string().url({ message: "Введіть коректне посилання" }).optional().or(z.literal("")),
});

type ProfileFormValues = z.infer<typeof profileSchema>;
type ArtistProfilePageProps = {
  mode?: "public" | "me";
};

const getSubscriptionArtist = (artist: SubscriptionArtist | undefined): User | null =>
  artist && typeof artist === "object" ? artist : null;

const PlusIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const ArtistProfilePage = ({ mode = "public" }: ArtistProfilePageProps) => {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const { accessToken, guestMode } = useAuthStore();
  const logout = useLogout();
  const isMePage = mode === "me";

  const [popupIndex, setPopupIndex] = useState<number | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const { data: userData, isLoading: meLoading } = useGetApiUserMe({
    query: { refetchOnWindowFocus: false, enabled: !!accessToken && !guestMode },
  });
  const me = userData?.data;

  const { data: artistData, isLoading: artistLoading } = useGetApiArtistById(id || "", {
    query: { enabled: !isMePage && !!id },
  });
  const artist = isMePage ? me : artistData?.data;
  const artistId = artist?.id;
  const isOwner = isMePage;
  const isArtist = artist?.role === "writer";
  const isReaderAccount = isMePage && me?.role === UserRole.reader;
  const canManageSubscription =
    !!artistId && !isOwner && isArtist && me?.role === UserRole.reader;

  const { data: galleryData, refetch: refetchGallery } = useGetApiGallery(
    artistId ? { author: artistId } : undefined,
    { query: { enabled: !!artistId && isArtist } }
  );
  const images = galleryData?.data || [];

  const { data: postsData } = useGetApiPosts(
    { authorId: artistId, limit: 3, sort: "date-desc" },
    { query: { enabled: !!artistId && isArtist } }
  );
  const posts = postsData?.data?.posts || [];

  const { data: mySubscriptionsData, isLoading: isSubscriptionsLoading } =
    useGetApiSubscriptionsMe({
      query: {
        enabled: isReaderAccount,
        refetchOnWindowFocus: false,
      },
    });
  const mySubscriptions = mySubscriptionsData?.data || [];

  const { data: subscriptionStatus, isLoading: isSubscriptionLoading } =
    useGetApiSubscriptionsArtistIdMe(artistId || "", {
      query: {
        enabled: canManageSubscription,
        refetchOnWindowFocus: false,
      },
    });
  const isSubscribed = !!subscriptionStatus?.data?.subscribed;

  const invalidateSubscriptionStatus = () => {
    if (!artistId) return;

    queryClient.invalidateQueries({
      queryKey: getGetApiSubscriptionsArtistIdMeQueryKey(artistId),
    });
  };

  const { mutate: subscribe, isPending: isSubscribing } =
    usePostApiSubscriptionsArtistId({
      mutation: {
        onSuccess: () => {
          toast.success("Ви підписалися на оновлення");
          invalidateSubscriptionStatus();
        },
        onError: () => toast.error("Не вдалося підписатися"),
      },
    });

  const { mutate: unsubscribe, isPending: isUnsubscribing } =
    useDeleteApiSubscriptionsArtistId({
      mutation: {
        onSuccess: () => {
          toast.success("Підписку скасовано");
          invalidateSubscriptionStatus();
        },
        onError: () => toast.error("Не вдалося скасувати підписку"),
      },
    });

  const { mutate: uploadImage, isPending: isUploading } = usePostApiGalleryUpload({
    mutation: {
      onSuccess: () => {
        toast.success("Фото успішно завантажено");
        refetchGallery();
      },
      onError: () => toast.error("Помилка при завантаженні фото"),
    },
  });

  const { mutate: deleteImage } = useDeleteApiGalleryId({
    mutation: {
      onSuccess: () => {
        toast.success("Фото видалено");
        refetchGallery();
      },
      onError: () => toast.error("Помилка при видаленні фото"),
    },
  });

  const { mutate: updateProfile, isPending: isUpdating } = usePutApiArtistsMe({
    mutation: {
      onSuccess: () => {
        toast.success("Профіль оновлено");
        setEditOpen(false);
        setAvatarFile(null);
        setAvatarPreview(null);
        queryClient.invalidateQueries({ queryKey: getGetApiUserMeQueryKey() });
        if (artistId) {
          queryClient.invalidateQueries({ queryKey: getGetApiArtistByIdQueryKey(artistId) });
        }
      },
      onError: () => toast.error("Помилка при оновленні профілю"),
    },
  });

  const { mutate: updateMyAvatar, isPending: isUpdatingAvatar } =
    usePutApiUserMeAvatar({
      mutation: {
        onSuccess: () => {
          toast.success("Аватар оновлено");
          setAvatarPreview(null);
          queryClient.invalidateQueries({ queryKey: getGetApiUserMeQueryKey() });
        },
        onError: () => {
          toast.error("Не вдалося оновити аватар");
          setAvatarPreview(null);
        },
      },
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      bio: artist?.bio || "",
      specializations: artist?.specializations?.join(", ") || "",
      instagram: artist?.socialLinks?.instagram || "",
      facebook: artist?.socialLinks?.facebook || "",
      tiktok: artist?.socialLinks?.tiktok || "",
    },
  });

  const handleEditOpen = () => {
    reset({
      bio: artist?.bio || "",
      specializations: artist?.specializations?.join(", ") || "",
      instagram: artist?.socialLinks?.instagram || "",
      facebook: artist?.socialLinks?.facebook || "",
      tiktok: artist?.socialLinks?.tiktok || "",
    });
    setEditOpen(true);
  };

  const onProfileSubmit = (data: ProfileFormValues) => {
    const specializations = data.specializations
      ? data.specializations.split(",").map((s) => s.trim()).filter(Boolean)
      : [];
    updateProfile({
      data: {
        bio: data.bio,
        specializations,
        socialLinks: {
          instagram: data.instagram || undefined,
          facebook: data.facebook || undefined,
          tiktok: data.tiktok || undefined,
        },
        avatarFile: avatarFile || undefined,
      },
    });
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleReaderAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarPreview(URL.createObjectURL(file));
    updateMyAvatar({ data: { avatar: file } });
    e.target.value = "";
  };

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadImage({ data: { image: file } });
  };

  const handleSubscriptionToggle = () => {
    if (!artistId) return;

    if (isSubscribed) {
      unsubscribe({ artistId });
    } else {
      subscribe({ artistId });
    }
  };

  const handlePrev = useCallback(() => {
    setPopupIndex((prev) =>
      prev !== null ? (prev - 1 + images.length) % images.length : null
    );
  }, [images.length]);

  const handleNext = useCallback(() => {
    setPopupIndex((prev) =>
      prev !== null ? (prev + 1) % images.length : null
    );
  }, [images.length]);

  if (isMePage ? meLoading : artistLoading) {
    return (
      <MainLayout>
        <div className="flex min-h-[50vh] items-center justify-center">
          <Loader size={40} />
        </div>
      </MainLayout>
    );
  }

  if (!artist) {
    return (
      <MainLayout>
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
          <h1 className="font-display text-3xl font-semibold">Візажиста не знайдено</h1>
          <Link to="/artists">
            <Button variant="outline">До списку візажистів</Button>
          </Link>
        </div>
      </MainLayout>
    );
  }

  const popupImg = popupIndex !== null ? images[popupIndex]?.url : null;
  const profileAvatar = avatarPreview || artist.avatar;

  return (
    <MainLayout>
      <Seo
        title={`${artist.username} | GlowHub`}
        description={
          artist.bio ||
          (isArtist
            ? `Профіль візажиста ${artist.username} на платформі GlowHub. Портфоліо та запис на консультацію.`
            : `Профіль користувача ${artist.username} на платформі GlowHub.`)
        }
        image={artist.avatar}
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />

      {/* Hero / profile header */}
      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden border-b border-border/20 bg-surface py-12 dark:border-border-dark/25 dark:bg-surface-dark sm:py-16">
        <div className="page-hero-gradient pointer-events-none absolute inset-0 opacity-60" />
        <div aria-hidden className="pointer-events-none absolute -left-14 top-1/3 h-64 w-64 rounded-full bg-primary-light/25 blur-3xl dark:bg-primary/15" style={{ animation: "blob 18s ease-in-out infinite" }} />
        <div className="relative z-[1] mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            <AnimateOnView delay={0} variant="scale">
              <div className="relative">
                {profileAvatar ? (
                  <img
                    src={profileAvatar}
                    alt={artist.username}
                    className="h-28 w-28 rounded-full border-4 border-primary/30 object-cover shadow-xl dark:border-primary-light/30 sm:h-36 sm:w-36"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-primary/30 bg-gradient-to-br from-primary to-primary-hover shadow-xl dark:border-primary-light/30 sm:h-36 sm:w-36">
                    <span className="text-4xl font-semibold text-white sm:text-5xl">
                      {artist.username?.slice(0, 1).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
            </AnimateOnView>

            <div className="flex-1">
              <AnimateOnView delay={80}>
                <div className="mb-1 flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-3xl font-semibold text-text dark:text-text-light sm:text-4xl">
                    {artist.username}
                  </h1>
                  {isArtist && (
                    <span className="rounded-full border border-primary/25 bg-primary-light/25 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary dark:border-primary/35 dark:bg-primary/15 dark:text-primary-light">
                      Візажист
                    </span>
                  )}
                </div>
              </AnimateOnView>

              {isArtist && artist.specializations && artist.specializations.length > 0 && (
                <AnimateOnView delay={120}>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {artist.specializations.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full border border-border/30 bg-surface/80 px-3 py-1 text-xs font-medium text-text-muted dark:border-border-dark/40 dark:bg-surface-dark/80 dark:text-text-muted-dark"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </AnimateOnView>
              )}

              {artist.bio && (
                <AnimateOnView delay={160}>
                  <p className="mb-4 max-w-2xl leading-relaxed text-text-muted dark:text-text-muted-dark">
                    {artist.bio}
                  </p>
                </AnimateOnView>
              )}

              <AnimateOnView delay={200}>
                <div className="flex flex-wrap items-center gap-3">
                  {artist.socialLinks?.instagram && (
                    <a
                      href={artist.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-border/30 bg-surface/60 px-3 py-1.5 text-sm text-text-muted transition-all hover:border-primary/40 hover:text-primary dark:border-border-dark/40 dark:bg-surface-dark/60 dark:text-text-muted-dark dark:hover:text-primary-light"
                    >
                      <InstagramIcon />
                      Instagram
                    </a>
                  )}
                  {isOwner && isArtist && (
                    <>
                      <Button variant="outline" size="sm" onClick={handleEditOpen}>
                        Редагувати профіль
                      </Button>
                      <Link to="/post/create">
                        <Button variant="primary" size="sm">
                          Написати статтю
                        </Button>
                      </Link>
                    </>
                  )}
                  {isReaderAccount && (
                    <label className="cursor-pointer rounded-full border border-border/30 bg-surface/60 px-3 py-1.5 text-sm text-text-muted transition-all hover:border-primary/40 hover:text-primary dark:border-border-dark/40 dark:bg-surface-dark/60 dark:text-text-muted-dark dark:hover:text-primary-light">
                      {isUpdatingAvatar ? "Оновлення..." : "Оновити аватар"}
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        disabled={isUpdatingAvatar}
                        onChange={handleReaderAvatarChange}
                      />
                    </label>
                  )}
                  {isOwner && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => logout.mutate()}
                      disabled={logout.status === "pending"}
                      isLoading={logout.status === "pending"}
                    >
                      Вийти
                    </Button>
                  )}
                  {canManageSubscription && (
                    <div className="flex flex-col gap-1">
                      <Button
                        type="button"
                        variant={isSubscribed ? "outline" : "primary"}
                        size="sm"
                        disabled={
                          isSubscriptionLoading || isSubscribing || isUnsubscribing
                        }
                        onClick={handleSubscriptionToggle}
                      >
                        {isSubscribed ? "Відписатися" : "Підписатися"}
                      </Button>
                      <span className="max-w-xs text-xs text-text-muted dark:text-text-muted-dark">
                        Отримуйте листи про нові пости цього візажиста
                      </span>
                    </div>
                  )}
                </div>
              </AnimateOnView>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {isReaderAccount && (
          <section className="mb-12">
            <AnimateOnView delay={0}>
              <div className="mb-6">
                <h2 className="font-display text-2xl font-semibold text-text dark:text-text-light">
                  Мої підписки
                </h2>
                <p className="mt-2 text-sm text-text-muted dark:text-text-muted-dark">
                  Автори, від яких ви отримуєте email-сповіщення про нові пости.
                </p>
              </div>
            </AnimateOnView>

            {isSubscriptionsLoading ? (
              <div className="flex justify-center py-10">
                <Loader size={32} />
              </div>
            ) : mySubscriptions.length === 0 ? (
              <AnimateOnView>
                <div className="rounded-2xl border border-dashed border-border/40 py-12 text-center dark:border-border-dark/50">
                  <p className="text-text-muted dark:text-text-muted-dark">
                    Ви ще не підписані на авторів
                  </p>
                  <Link
                    to="/artists"
                    className="mt-3 inline-flex text-sm font-medium text-primary hover:text-primary-hover dark:text-primary-light"
                  >
                    Перейти до візажистів
                  </Link>
                </div>
              </AnimateOnView>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {mySubscriptions.map((subscription, index) => {
                  const subscribedArtist = getSubscriptionArtist(subscription.artist);

                  if (!subscribedArtist?.id) return null;

                  return (
                    <AnimateOnView
                      key={subscription.id || subscribedArtist.id}
                      delay={(index % 3) * 70}
                    >
                      <Link
                        to={`/artist/${subscribedArtist.id}`}
                        className="flex h-full items-center gap-4 rounded-2xl border border-border/30 bg-surface p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md dark:border-border-dark/40 dark:bg-surface-dark"
                      >
                        {subscribedArtist.avatar ? (
                          <img
                            src={subscribedArtist.avatar}
                            alt={subscribedArtist.username}
                            className="h-14 w-14 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/15 text-lg font-semibold uppercase text-primary dark:bg-primary/25 dark:text-primary-light">
                            {subscribedArtist.username?.slice(0, 1)}
                          </span>
                        )}
                        <div className="min-w-0">
                          <h3 className="truncate font-semibold text-text dark:text-text-light">
                            {subscribedArtist.username}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-sm text-text-muted dark:text-text-muted-dark">
                            {subscribedArtist.bio || "Переглянути профіль автора"}
                          </p>
                        </div>
                      </Link>
                    </AnimateOnView>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Gallery + Booking sidebar — only for artists */}
        {isArtist && (
          <div className={`mb-12 grid gap-10 ${isOwner ? "" : "lg:grid-cols-[1fr_360px]"}`}>
            <section>
              <AnimateOnView delay={0}>
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-display text-2xl font-semibold text-text dark:text-text-light">
                    Портфоліо
                  </h2>
                </div>
              </AnimateOnView>

              {images.length === 0 && !isOwner ? (
                <AnimateOnView>
                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border/40 py-14 text-center dark:border-border-dark/50">
                    <p className="text-text-muted dark:text-text-muted-dark">
                      Поки немає робіт у портфоліо
                    </p>
                  </div>
                </AnimateOnView>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {images.map((image, idx) => (
                    <AnimateOnView key={image.id} delay={(idx % 3) * 70} variant="scale">
                      <div className="group relative overflow-hidden rounded-2xl border border-border/25 bg-surface shadow-sm dark:border-border-dark/35 dark:bg-surface-dark"
                        style={{ aspectRatio: idx % 5 === 0 ? "1/1.2" : idx % 7 === 0 ? "1/0.85" : "1/1" }}
                      >
                        <button
                          type="button"
                          className="absolute inset-0 cursor-zoom-in"
                          onClick={() => setPopupIndex(idx)}
                          aria-label={`Переглянути фото ${idx + 1}`}
                        >
                          <img
                            src={image.url}
                            alt={image.caption || `Робота ${idx + 1}`}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            <span className="rounded-full border border-white/25 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                              Переглянути
                            </span>
                          </div>
                        </button>
                        {isOwner && (
                          <button
                            type="button"
                            onClick={() => image.id && deleteImage({ id: image.id })}
                            className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-0 transition-all group-hover:opacity-100 hover:bg-red-600/80 focus-visible:opacity-100 focus-visible:outline-none"
                            aria-label="Видалити фото"
                          >
                            <TrashIcon />
                          </button>
                        )}
                      </div>
                    </AnimateOnView>
                  ))}

                  {isOwner && (
                    <AnimateOnView delay={(images.length % 3) * 70} variant="scale">
                      <label
                        className="group relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border/45 text-center text-text-muted transition-all duration-300 hover:border-primary/70 hover:bg-primary-light/20 hover:text-primary dark:border-border-dark/50 dark:text-text-muted-dark dark:hover:border-primary-light dark:hover:bg-primary/15 dark:hover:text-primary-light"
                        style={{ aspectRatio: "1/1" }}
                      >
                        {isUploading ? (
                          <Loader />
                        ) : (
                          <>
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light/30 text-primary transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-primary/20 dark:text-primary-light">
                              <PlusIcon />
                            </span>
                            <span className="text-sm font-medium">Додати фото</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={handleUploadImage}
                          aria-label="Завантажити нове фото"
                        />
                      </label>
                    </AnimateOnView>
                  )}
                </div>
              )}
            </section>

            {!isOwner && (
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <AnimateOnView delay={100}>
                  <div className="rounded-3xl border border-border/25 bg-surface p-6 shadow-sm ring-1 ring-black/5 dark:border-border-dark/35 dark:bg-surface-dark dark:ring-white/5">
                    <h2 className="mb-1 font-display text-xl font-semibold text-text dark:text-text-light">
                      Записатися на консультацію
                    </h2>
                    <p className="mb-5 text-sm text-text-muted dark:text-text-muted-dark">
                      Залиште свої контакти і {artist.username} зв'яжеться з вами найближчим часом.
                    </p>
                    <BookingForm
                      artistId={artist.id || ""}
                      artistName={artist.username || ""}
                    />
                  </div>
                </AnimateOnView>
              </aside>
            )}
        </div>
        )}

        {/* Recent posts — full width */}
        {posts.length > 0 && (
          <section>
            <AnimateOnView delay={0}>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-text dark:text-text-light">
                  Останні статті
                </h2>
                <Link
                  to={`/blog?authorId=${artistId}`}
                  className="text-sm font-medium text-primary transition-colors hover:text-primary-hover dark:text-primary-light"
                >
                  Всі статті →
                </Link>
              </div>
            </AnimateOnView>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, idx) => (
                <AnimateOnView key={post.id} delay={idx * 80}>
                  <PostCard
                    title={post.title || "Без назви"}
                    excerpt={post.excerpt || "Опис відсутній"}
                    author={post.author?.username || "Автор невідомий"}
                    href={`/post/${post.slug}`}
                    imageUrl={post.imageUrl}
                    date={post.date ? new Date(post.date).toLocaleDateString("uk-UA") : ""}
                  />
                </AnimateOnView>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Gallery lightbox — image full width on mobile; side arrows only on md+ */}
      <Popup open={popupIndex !== null} onClose={() => setPopupIndex(null)} wide>
        {popupImg && (
          <div className="flex w-full min-w-0 flex-col items-stretch gap-3 pt-2 md:flex-row md:items-center md:justify-center md:gap-2 md:pt-0">
            <button
              type="button"
              onClick={handlePrev}
              className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 md:flex"
              aria-label="Попереднє фото"
            >
              <ChevronLeftIcon />
            </button>
            <div className="relative w-full min-w-0 max-w-full flex-1">
              <img
                src={popupImg}
                alt="Велике фото"
                className="mx-auto max-h-[min(78dvh,85svh)] w-full object-contain rounded-2xl shadow-2xl md:max-h-[80vh]"
              />
              {popupIndex !== null && (
                <div className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs text-white backdrop-blur-sm md:block">
                  {popupIndex + 1} / {images.length}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 md:flex"
              aria-label="Наступне фото"
            >
              <ChevronRightIcon />
            </button>
            {popupIndex !== null && (
              <div className="flex w-full max-w-sm items-center justify-between gap-3 self-center md:hidden">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition active:scale-95"
                  aria-label="Попереднє фото"
                >
                  <ChevronLeftIcon />
                </button>
                <span className="shrink-0 text-sm text-white/90 tabular-nums">
                  {popupIndex + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition active:scale-95"
                  aria-label="Наступне фото"
                >
                  <ChevronRightIcon />
                </button>
              </div>
            )}
          </div>
        )}
      </Popup>

      {/* Profile edit modal */}
      <Popup open={editOpen} onClose={() => setEditOpen(false)}>
        <div className="w-full max-w-lg rounded-2xl border border-border/25 bg-surface p-6 shadow-xl dark:border-border-dark/35 dark:bg-surface-dark">
          <h2 className="mb-5 font-display text-xl font-semibold text-text dark:text-text-light">
            Редагувати профіль
          </h2>
          <form onSubmit={handleSubmit(onProfileSubmit)} className="flex flex-col gap-4">
            {/* Avatar */}
            <div>
              <label className="mb-1 block text-sm font-medium text-primary dark:text-primary-light">
                Аватар
              </label>
              <div className="flex items-center gap-4">
                {(avatarPreview || artist.avatar) && (
                  <img
                    src={avatarPreview || artist.avatar}
                    alt="Аватар"
                    className="h-16 w-16 rounded-full object-cover border-2 border-primary/30"
                  />
                )}
                <label className="cursor-pointer rounded-xl border border-dashed border-border/50 px-4 py-2 text-sm text-text-muted transition-all hover:border-primary/50 hover:text-primary dark:border-border-dark/50 dark:text-text-muted-dark dark:hover:text-primary-light">
                  Вибрати фото
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleAvatarChange}
                  />
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="edit-bio" className="mb-1 block text-sm font-medium text-primary dark:text-primary-light">
                Про себе
              </label>
              <textarea
                id="edit-bio"
                rows={3}
                placeholder="Розкажіть про себе, ваш досвід та підхід до роботи..."
                className="w-full resize-none rounded-xl border border-border-input bg-bg-input px-4 py-2.5 text-text transition-[border-color,box-shadow] duration-200 placeholder:text-text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/35 dark:border-border-input-dark dark:bg-bg-input-dark dark:text-text-light dark:placeholder:text-text-muted-dark/70"
                {...register("bio")}
              />
            </div>

            <TextField
              label="Спеціалізації"
              placeholder="Весільний макіяж, Вечірній макіяж, Навчання"
              hint="Введіть через кому"
              error={errors.specializations?.message}
              {...register("specializations")}
            />

            <TextField
              label="Instagram"
              placeholder="https://instagram.com/yourusername"
              error={errors.instagram?.message}
              {...register("instagram")}
            />
            <TextField
              label="Facebook"
              placeholder="https://facebook.com/yourpage"
              error={errors.facebook?.message}
              {...register("facebook")}
            />
            <TextField
              label="TikTok"
              placeholder="https://tiktok.com/@yourusername"
              error={errors.tiktok?.message}
              {...register("tiktok")}
            />

            <div className="mt-2 flex gap-3">
              <Button type="submit" isLoading={isUpdating} disabled={isUpdating} className="flex-1 justify-center">
                Зберегти
              </Button>
              <Button type="button" variant="outline" onClick={() => setEditOpen(false)} className="flex-1 justify-center">
                Скасувати
              </Button>
            </div>
          </form>
        </div>
      </Popup>
    </MainLayout>
  );
};

export default ArtistProfilePage;
