"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Table from "@/components/molecules/Table";
import { Post } from "@/lib/types";
import { listArticles, ApiError } from "@/lib/api";

export default function BlogPreview() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    listArticles(200, 0)
      .then((data) => {
        if (ignore) return;
        // Only keep published articles for the preview tab
        setPosts(data.filter((p: Post) => p.status === "publish"));
        setError(null);
      })
      .catch((err) => {
        if (ignore) return;
        setError(err instanceof ApiError ? err.message : "Failed to load articles.");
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
        <Table
          posts={posts}
          onView={handleView}
          emptyMessage="No published articles available to preview."
        />
      )}
    </div>
  );
}
