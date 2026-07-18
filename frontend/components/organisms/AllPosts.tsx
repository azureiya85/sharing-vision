"use client";

import { useEffect, useState } from "react";
import Tabs from "@/components/molecules/Tabs";
import Table from "@/components/molecules/Table";
import { Post, PostStatus } from "@/lib/types";
import { listArticles, updateArticle, ApiError } from "@/lib/api";

interface AllPostsProps {
  onEdit: (post: Post) => void;
  refreshKey?: number;
}

const TAB_EMPTY_MESSAGE: Record<PostStatus, string> = {
  publish: "No published articles yet.",
  draft: "No drafts yet.",
  thrash: "Trash is empty.",
};

export default function AllPosts({ onEdit, refreshKey }: AllPostsProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<PostStatus>("publish");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    listArticles(200, 0)
      .then((data) => {
        if (ignore) return;
        setPosts(data);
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
  }, [refreshKey]);

  const handleTrash = async (post: Post) => {
    const previous = posts;
    setPosts((curr) => curr.map((p) => (p.id === post.id ? { ...p, status: "thrash" } : p)));
    try {
      await updateArticle(post.id, {
        title: post.title,
        content: post.content,
        category: post.category,
        status: "thrash",
      });
    } catch (err) {
      setPosts(previous);
      setError(err instanceof ApiError ? err.message : "Failed to move article to trash.");
    }
  };

  const counts: Record<PostStatus, number> = {
    publish: posts.filter((p) => p.status === "publish").length,
    draft: posts.filter((p) => p.status === "draft").length,
    thrash: posts.filter((p) => p.status === "thrash").length,
  };

  const visible = posts.filter((p) => p.status === activeTab);

  return (
    <div>
      <Tabs active={activeTab} onChange={setActiveTab} counts={counts} />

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
            posts={visible}
            onEdit={onEdit}
            onTrash={handleTrash}
            emptyMessage={TAB_EMPTY_MESSAGE[activeTab]}
          />
        )}
      </div>
    </div>
  );
}
