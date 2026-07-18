"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Tabs from "@/components/molecules/Tabs";
import Table from "@/components/molecules/Table";
import PopUpWindow from "@/components/molecules/PopUpWindow";
import Pagination from "@/components/molecules/Pagination";
import { Post, PostStatus } from "@/lib/types";
import { listArticles, updateArticle, deleteArticle, ApiError } from "@/lib/api";

interface AllPostsProps {
  onEdit: (post: Post) => void;
  refreshKey?: number;
}

const ITEMS_PER_PAGE = 5;

const TAB_EMPTY_MESSAGE: Record<PostStatus, string> = {
  publish: "No published articles yet.",
  draft: "No drafts yet.",
  thrash: "Trash is empty.",
};

export default function AllPosts({ onEdit, refreshKey }: AllPostsProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<PostStatus>("publish");
  const [currentPage, setCurrentPage] = useState(1); // Pagination state

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modal State
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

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
        toast.error("Failed to load articles.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [refreshKey]);

  // Reset pagination when switching tabs
  const handleTabChange = (tab: PostStatus) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const handleTrash = async (post: Post) => {
    if (post.status === "thrash") {
      setPostToDelete(post);
      return;
    }

    const previous = posts;
    setPosts((curr) => curr.map((p) => (p.id === post.id ? { ...p, status: "thrash" } : p)));
    try {
      await updateArticle(post.id, {
        title: post.title,
        content: post.content,
        category: post.category,
        status: "thrash",
      });
      toast.success("Article moved to trash.");
    } catch (err) {
      setPosts(previous);
      toast.error(err instanceof ApiError ? err.message : "Failed to move article to trash.");
    }
  };

  const confirmDelete = async () => {
    if (!postToDelete) return;

    setIsDeleting(true);
    try {
      await deleteArticle(postToDelete.id);
      setPosts((curr) => curr.filter((p) => p.id !== postToDelete.id));
      toast.success("Article permanently deleted.");
      setPostToDelete(null);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed to permanently delete article.");
    } finally {
      setIsDeleting(false);
    }
  };

  const counts: Record<PostStatus, number> = {
    publish: posts.filter((p) => p.status === "publish").length,
    draft: posts.filter((p) => p.status === "draft").length,
    thrash: posts.filter((p) => p.status === "thrash").length,
  };

  // Pagination Logic
  const visible = posts.filter((p) => p.status === activeTab);
  const totalPages = Math.ceil(visible.length / ITEMS_PER_PAGE) || 1;
  const paginatedPosts = visible.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div>
      <Tabs active={activeTab} onChange={handleTabChange} counts={counts} />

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
              onEdit={onEdit}
              onTrash={handleTrash}
              emptyMessage={TAB_EMPTY_MESSAGE[activeTab]}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      <PopUpWindow
        isOpen={!!postToDelete}
        title="Delete Article"
        onConfirm={confirmDelete}
        onCancel={() => setPostToDelete(null)}
        loading={isDeleting}
        isDestructive={true}
      >
        Are you sure you want to delete the article <strong>&ldquo;{postToDelete?.title}&rdquo;</strong>? This action is permanent.
      </PopUpWindow>
    </div>
  );
}
