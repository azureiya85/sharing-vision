"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Table from "@/components/molecules/Table";
import Pagination from "@/components/molecules/Pagination";
import { Post } from "@/lib/types";
import { listArticles, ApiError } from "@/lib/api";

const ITEMS_PER_PAGE = 5;

export default function BlogPreview() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1); // Pagination state

  useEffect(() => {
    let ignore = false;

    listArticles(200, 0)
      .then((data) => {
        if (ignore) return;
        setPosts(data.filter((p: Post) => p.status === "publish"));
        setError(null);
      })
      .catch((err) => {
        if (ignore) return;
        const msg = err instanceof ApiError ? err.message : "Failed to load articles.";
        setError(msg);
        toast.error(msg); // Toast for network errors
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const handleView = (post: Post) => {
    router.push(`/articles/${post.id}`);
  };

  // Pagination Logic
  const totalPages = Math.ceil(posts.length / ITEMS_PER_PAGE) || 1;
  const paginatedPosts = posts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="mt-4">
      {error && (
        <div className="mb-4 rounded-md border border-trashed bg-trashed-bg px-4 py-3 text-sm text-trashed">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-lg border border-border bg-surface py-16 text-center text-sm text-muted">
          Loading articles…
        </div>
      ) : (
        <>
          <Table
            posts={paginatedPosts}
            onView={handleView}
            emptyMessage="No published articles available to preview."
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}
