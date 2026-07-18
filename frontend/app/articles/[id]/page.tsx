import { notFound } from "next/navigation";

// Server-side fetch to get the specific article by ID
async function getArticle(id: string) {
  const res = await fetch(`http://localhost:8080/article/${id}`, {
    cache: "no-store"
  });

  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error("Failed to fetch article");
  }

  return res.json();
}

export default async function ArticlePreviewPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const article = await getArticle(id);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-8">
      <div className="w-full max-w-2xl rounded-lg border border-border bg-surface p-12 text-center shadow-sm">
        <h1 className="mb-4 text-2xl font-bold text-ink">
          Under Construction: {article.title}
        </h1>
        <p className="text-sm text-muted">
          Viewing article ID: {id} | Category: {article.category}
        </p>
      </div>
    </div>
  );
}
