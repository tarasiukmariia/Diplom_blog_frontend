import { useState, useRef, useEffect, useMemo } from "react";
import useDebounce from "../../hooks/useDebounce";
import { ComplaintStatus } from "../../api/blogAPI.schemas";
import { useGetApiComplaints } from "../../api/complaints/complaints";
import AnimateOnView from "../../components/AnimateOnView";
import Seo from "../../components/Seo";
import withAuth from "../../hocs/withAuth";
import MainLayout from "../../layouts/main/MainLayout";
import ComplaintCard from "./components/ComplaintCard";
import Loader from "../../components/ui/Loader";
import ComplaintsFilter from "./components/ComplaintsFilter";

const ComplaintsPage = () => {
  const [status, setStatus] = useState<string>("");
  const [postSlug, setPostSlug] = useState("");
  const [page, setPage] = useState(1);
  const [totalComplaints, setTotalComplaints] = useState(0);

  const debouncedPostSlug = useDebounce(postSlug, 300);

  const { data: complaintsData, isFetching: isLoading } = useGetApiComplaints({
    status: (status as ComplaintStatus) || undefined,
    postSlug: debouncedPostSlug || undefined,
    limit: 5,
    page: page,
  });

  const complaints = useMemo(
    () => complaintsData?.data.complaints || [],
    [complaintsData]
  );

  const [allComplaints, setAllComplaints] = useState(complaints);
  const observer = useRef<IntersectionObserver | null>(null);
  const lastComplaintRef = useRef<HTMLDivElement | null>(null);

  const hasMore = !!totalComplaints && allComplaints.length < totalComplaints;

  useEffect(() => {
    if (isLoading || !hasMore) return;
    const callback = (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting) setPage((prev) => prev + 1);
    };
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(callback);
    if (lastComplaintRef.current) observer.current.observe(lastComplaintRef.current);
    return () => { if (observer.current) observer.current.disconnect(); };
  }, [isLoading, hasMore]);

  useEffect(() => {
    const total = complaintsData?.data.total || 0;
    setTotalComplaints(total);
    if (!complaints.length && page !== 1) return;
    if (page === 1) {
      setAllComplaints(complaints);
    } else {
      setAllComplaints((prev) => [...prev, ...complaints]);
    }
  }, [complaintsData, page, complaints]);

  useEffect(() => {
    setPage(1);
  }, [status, debouncedPostSlug]);

  const removeFromList = (id: string) => {
    setAllComplaints((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <MainLayout>
      <Seo
        title="Скарги | Блог візажиста Марії"
        description="Перегляньте та керуйте скаргами на публікації."
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section className="mx-auto max-w-4xl px-1 py-8 sm:px-4">
        <AnimateOnView delay={0}>
          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 dark:text-primary-light/80">
              Адмін-панель
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-primary dark:text-primary-light sm:text-4xl">
              Скарги
            </h1>
          </div>
        </AnimateOnView>

        <ComplaintsFilter
          status={status}
          postSlug={postSlug}
          onStatusChange={setStatus}
          onPostSlugChange={setPostSlug}
        />

        {isLoading && !allComplaints.length ? (
          <div className="flex justify-center py-12">
            <Loader size={36} />
          </div>
        ) : allComplaints.length > 0 ? (
          <div className="space-y-4">
            {allComplaints.map((complaint, index) => (
              <AnimateOnView
                key={complaint.id || index}
                delay={(index % 5) * 60}
                variant="slide-up"
              >
                <ComplaintCard
                  complaintId={complaint.id || "unknown"}
                  postSlug={complaint.post?.slug || ""}
                  type={complaint.type || "other"}
                  description={complaint.description || "Без опису"}
                  status={complaint.status || "pending"}
                  createdAt={
                    complaint.createdAt
                      ? new Date(complaint.createdAt).toLocaleDateString("uk-UA", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "Дата невідома"
                  }
                  removeFromList={removeFromList}
                  setSlugSearch={setPostSlug}
                />
              </AnimateOnView>
            ))}
          </div>
        ) : (
          <AnimateOnView delay={0}>
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border/40 py-20 text-center dark:border-border-dark/50">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary/50 dark:text-primary-light/50" aria-hidden>
                <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                <rect x="9" y="3" width="6" height="4" rx="1" />
                <path d="M9 12h6M9 16h4" />
              </svg>
              <p className="text-lg font-medium text-text-muted dark:text-text-muted-dark">
                Немає скарг для відображення
              </p>
            </div>
          </AnimateOnView>
        )}

        {allComplaints.length > 0 && (hasMore || isLoading) && (
          <div ref={lastComplaintRef} className="flex items-center justify-center pt-16">
            <Loader size={24} />
          </div>
        )}
      </section>
    </MainLayout>
  );
};

const AuthenticatedComplaintsPage = withAuth(ComplaintsPage, ["admin"]);

export default AuthenticatedComplaintsPage;
