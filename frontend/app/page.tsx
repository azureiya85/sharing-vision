"use client";

import { useState } from "react";
import MainLayout, { Section } from "@/components/templates/MainLayout";
import AllPosts from "@/components/organisms/AllPosts";
import BlogForm from "@/components/organisms/BlogForm";
import { Post } from "@/lib/types";

export default function Home() {
  const [section, setSection] = useState<Section>("all-posts");
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleNavigate = (next: Section) => {
    if (next === "form") setEditingPost(null);
    setSection(next);
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setSection("form");
  };

  const handleFormSuccess = () => {
    setEditingPost(null);
    setSection("all-posts");
    setRefreshKey((k) => k + 1);
  };

  return (
    <MainLayout active={section} editingPost={editingPost} onNavigate={handleNavigate}>
      {section === "all-posts" && <AllPosts onEdit={handleEdit} refreshKey={refreshKey} />}
      {section === "form" && <BlogForm post={editingPost} onSuccess={handleFormSuccess} />}
      {section === "preview" && (
        <div className="rounded-lg border border-border bg-surface py-16 text-center text-sm text-muted">
          UNDER CONSTRUCTION
        </div>
      )}
    </MainLayout>
  );
}
