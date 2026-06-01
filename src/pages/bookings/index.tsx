import { useState } from "react";
import MainLayout from "../../layouts/main/MainLayout";
import AnimateOnView from "../../components/AnimateOnView";
import Seo from "../../components/Seo";
import Loader from "../../components/ui/Loader";
import Button from "../../components/ui/Button";
import withAuth from "../../hocs/withAuth";
import { useGetApiBookings, usePatchApiBookingsId, useDeleteApiBookingsId } from "../../api/bookings/bookings";
import { useQueryClient } from "@tanstack/react-query";
import { getGetApiBookingsQueryKey } from "../../api/bookings/bookings";
import { UserRole, type Booking } from "../../api/blogAPI.schemas";
import toast from "react-hot-toast";

const statusLabels: Record<string, { label: string; className: string }> = {
  pending: {
    label: "Очікує",
    className:
      "border-yellow-400/40 bg-yellow-50 text-yellow-700 dark:border-yellow-500/30 dark:bg-yellow-900/20 dark:text-yellow-400",
  },
  confirmed: {
    label: "Підтверджено",
    className:
      "border-green-400/40 bg-green-50 text-green-700 dark:border-green-500/30 dark:bg-green-900/20 dark:text-green-400",
  },
  rejected: {
    label: "Відхилено",
    className:
      "border-red-400/40 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-900/20 dark:text-red-400",
  },
};

const BookingRow = ({
  booking,
  onStatusChange,
  onDelete,
  isUpdating,
}: {
  booking: Booking;
  onStatusChange: (id: string, status: "pending" | "confirmed" | "rejected") => void;
  onDelete: (id: string) => void;
  isUpdating: boolean;
}) => {
  const status = statusLabels[booking.status || "pending"];
  const artistName =
    typeof booking.artist === "object" && booking.artist !== null
      ? (booking.artist as { username?: string }).username
      : undefined;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border/25 bg-surface p-4 shadow-sm ring-1 ring-black/5 transition-all dark:border-border-dark/35 dark:bg-surface-dark dark:ring-white/5 sm:flex-row sm:items-start sm:gap-6">
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="font-semibold text-text dark:text-text-light">{booking.name}</span>
          <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${status.className}`}>
            {status.label}
          </span>
          {artistName && (
            <span className="rounded-full border border-primary/20 bg-primary-light/20 px-2.5 py-0.5 text-xs text-primary dark:border-primary/30 dark:bg-primary/15 dark:text-primary-light">
              → {artistName}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-muted dark:text-text-muted-dark">
          <span>{booking.email}</span>
          <span>{booking.phone}</span>
          {booking.createdAt && (
            <span>{new Date(booking.createdAt).toLocaleDateString("uk-UA")}</span>
          )}
        </div>
        {booking.message && (
          <p className="mt-2 text-sm text-text-muted dark:text-text-muted-dark italic">
            "{booking.message}"
          </p>
        )}
      </div>

      <div className="flex flex-wrap shrink-0 items-center gap-2">
        {booking.status !== "confirmed" && (
          <Button
            size="sm"
            variant="outline"
            disabled={isUpdating}
            onClick={() => booking.id && onStatusChange(booking.id, "confirmed")}
            className="text-green-600 border-green-400/40 hover:bg-green-50 dark:text-green-400 dark:border-green-500/30 dark:hover:bg-green-900/20"
          >
            Підтвердити
          </Button>
        )}
        {booking.status !== "rejected" && (
          <Button
            size="sm"
            variant="outline"
            disabled={isUpdating}
            onClick={() => booking.id && onStatusChange(booking.id, "rejected")}
            className="text-red-600 border-red-400/40 hover:bg-red-50 dark:text-red-400 dark:border-red-500/30 dark:hover:bg-red-900/20"
          >
            Відхилити
          </Button>
        )}
        <Button
          size="sm"
          variant="outline"
          disabled={isUpdating}
          onClick={() => booking.id && onDelete(booking.id)}
          className="text-text-muted hover:text-red-600 dark:text-text-muted-dark dark:hover:text-red-400"
        >
          Видалити
        </Button>
      </div>
    </div>
  );
};

const BookingsPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<"all" | "pending" | "confirmed" | "rejected">("all");

  const { data, isLoading } = useGetApiBookings();
  const bookings: Booking[] = data?.data || [];

  const { mutate: updateStatus, isPending: isUpdating } = usePatchApiBookingsId({
    mutation: {
      onSuccess: () => {
        toast.success("Статус оновлено");
        queryClient.invalidateQueries({ queryKey: getGetApiBookingsQueryKey() });
      },
      onError: () => toast.error("Помилка при оновленні статусу"),
    },
  });

  const { mutate: deleteBooking } = useDeleteApiBookingsId({
    mutation: {
      onSuccess: () => {
        toast.success("Запис видалено");
        queryClient.invalidateQueries({ queryKey: getGetApiBookingsQueryKey() });
      },
      onError: () => toast.error("Помилка при видаленні"),
    },
  });

  const filtered =
    filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  const counts = {
    all: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    rejected: bookings.filter((b) => b.status === "rejected").length,
  };

  const filters: Array<{ key: typeof filter; label: string }> = [
    { key: "all", label: `Всі (${counts.all})` },
    { key: "pending", label: `Очікують (${counts.pending})` },
    { key: "confirmed", label: `Підтверджені (${counts.confirmed})` },
    { key: "rejected", label: `Відхилені (${counts.rejected})` },
  ];

  return (
    <MainLayout>
      <Seo
        title="Записи на консультацію | GlowHub"
        description="Управління записами клієнтів на консультацію"
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />

      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden border-b border-border/20 bg-surface py-10 dark:border-border-dark/25 dark:bg-surface-dark sm:py-14">
        <div className="page-hero-gradient pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-[1] mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimateOnView delay={0}>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-light/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary dark:border-primary/35 dark:bg-primary/15 dark:text-primary-light">
              Кабінет
            </p>
          </AnimateOnView>
          <AnimateOnView delay={80}>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-text dark:text-text-light sm:text-4xl">
              <span className="gradient-text">Записи на консультацію</span>
            </h1>
          </AnimateOnView>
          <AnimateOnView delay={140}>
            <p className="mt-2 text-text-muted dark:text-text-muted-dark">
              Керуйте запитами клієнтів на консультацію
            </p>
          </AnimateOnView>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filter tabs */}
        <AnimateOnView delay={0}>
          <div className="mb-6 flex flex-wrap gap-2">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                  filter === key
                    ? "border-primary bg-primary text-white shadow-sm"
                    : "border-border/30 bg-surface text-text-muted hover:border-primary/40 hover:text-primary dark:border-border-dark/40 dark:bg-surface-dark dark:text-text-muted-dark dark:hover:text-primary-light"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </AnimateOnView>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader size={40} />
          </div>
        ) : filtered.length === 0 ? (
          <AnimateOnView>
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border/40 py-20 text-center dark:border-border-dark/50">
              <p className="text-lg text-text-muted dark:text-text-muted-dark">
                {filter === "all" ? "Поки немає записів" : "Немає записів у цій категорії"}
              </p>
            </div>
          </AnimateOnView>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((booking, idx) => (
              <AnimateOnView key={booking.id} delay={idx * 50}>
                <BookingRow
                  booking={booking}
                  onStatusChange={(id, status) => updateStatus({ id, data: { status } })}
                  onDelete={(id) => deleteBooking({ id })}
                  isUpdating={isUpdating}
                />
              </AnimateOnView>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

const AuthenticatedBookingsPage = withAuth(BookingsPage, [UserRole.writer]);

export default AuthenticatedBookingsPage;
