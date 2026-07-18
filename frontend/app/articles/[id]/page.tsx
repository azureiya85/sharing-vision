// frontend/app/articles/[id]/page.tsx
import { notFound } from "next/navigation";
import { Post } from "@/lib/types";
import ArticleLayout from "@/components/templates/ArticleLayout";
import ArticleView from "@/components/organisms/ArticleView";

// Fetch the specific article
async function getArticle(id: string): Promise<Post | null> {
  const res = await fetch(`http://localhost:8080/article/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error("Failed to fetch article");
  }

  return res.json();
}

// Fetch all articles to determine Next/Previous neighbors
async function getPublishedArticles(): Promise<Post[]> {
  const res = await fetch(`http://localhost:8080/article/200/0`, {
    cache: "no-store",
  });

  if (!res.ok) return [];

  const allPosts: Post[] = await res.json();
  return allPosts.filter((p) => p.status === "publish");
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Fetch data in parallel for speed
  const [article, publishedArticles] = await Promise.all([
    getArticle(id),
    getPublishedArticles()
  ]);

  // If article doesn't exist or isn't published, throw a 404
  if (!article || article.status !== "publish") {
    notFound();
  }

  // Find neighbors for Previous/Next buttons
  const currentIndex = publishedArticles.findIndex((p) => p.id.toString() === id);
  const nextArticle = currentIndex > 0 ? publishedArticles[currentIndex - 1] : null;
  const prevArticle = currentIndex < publishedArticles.length - 1 ? publishedArticles[currentIndex + 1] : null;

  return (
    <ArticleLayout>
      <ArticleView
        article={article}
        prevArticle={prevArticle}
        nextArticle={nextArticle}
      />
    </ArticleLayout>
  );
}
