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

  const {
    data: complaintsData,
    refetch,
    isFetching: isLoading,
  } = useGetApiComplaints({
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
      if (entries[0].isIntersecting) {
        setPage((prevPage) => prevPage + 1);
      }
    };

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(callback);
    if (lastComplaintRef.current)
      observer.current.observe(lastComplaintRef.current);

    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, [isLoading, hasMore, lastComplaintRef]);

  useEffect(() => {
    const total = complaintsData?.data.total || 0;
    setTotalComplaints(total);

    if (!complaints.length && page !== 1) {
      return;
    }

    if (page === 1) {
      setAllComplaints(complaints);
    } else {
      setAllComplaints((prevComplaints) => [...prevComplaints, ...complaints]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [complaintsData]);

  useEffect(() => {
    setPage(1);
  }, [status, debouncedPostSlug]);

  const refetchComplaints = () => {
    refetch();
    setPostSlug("");
    setStatus("");
    setPage(1);
  };

  return (
    <MainLayout>
      <Seo
        title="Скарги | Блог візажиста Марії"
        description="Перегляньте та керуйте скаргами на ваші публікації."
        image="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section className="max-w-5xl mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-primary mb-6">Скарги</h1>
        <ComplaintsFilter
          status={status}
          postSlug={postSlug}
          onStatusChange={setStatus}
          onPostSlugChange={setPostSlug}
        />
        {isLoading && !allComplaints.length ? (
          <div className="flex justify-center py-8">
            <Loader />
          </div>
        ) : allComplaints.length > 0 ? (
          <div className="space-y-4">
            {allComplaints.map((complaint, index) => (
              <AnimateOnView
                key={complaint.id || "unknown"}
                delay={(index % 3) * 100}
              >
                <ComplaintCard
                  complaintId={complaint.id || "unknown"}
                  postSlug={complaint.post?.slug || ""}
                  type={complaint.type || "other"}
                  description={complaint.description || "Без опису"}
                  status={complaint.status || "pending"}
                  createdAt={
                    complaint.createdAt
                      ? new Date(complaint.createdAt).toLocaleDateString()
                      : "Дата невідома"
                  }
                  refetchComplaints={refetchComplaints}
                  setSlugSearch={setPostSlug}
                />
              </AnimateOnView>
            ))}
          </div>
        ) : (
          <p className="text-text-muted">Немає скарг для відображення.</p>
        )}
        {allComplaints.length > 0 && (hasMore || isLoading) && (
          <>
            <div
              className="flex justify-center items-center pt-20"
              ref={lastComplaintRef}
            >
              <Loader size={24} />
            </div>
          </>
        )}
      </section>
    </MainLayout>
  );
};

const AuthenticatedComplaintsPage = withAuth(ComplaintsPage, ["admin"]);

export default AuthenticatedComplaintsPage;
