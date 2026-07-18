import Link from "next/link";
import Button from "@/components/atoms/Button";
import ScrollToTopButton from "@/components/atoms/ScrollToTopButton";
import { Post } from "@/lib/types";

interface ArticleViewProps {
  article: Post;
  prevArticle: Post | null;
  nextArticle: Post | null;
}

export default function ArticleView({ article, prevArticle, nextArticle }: ArticleViewProps) {
  const formattedDate = new Date(article.created_date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      {/* Article Card */}
      <article className="rounded-lg border border-border bg-surface p-8 shadow-sm md:p-12">
        <h1 className="mb-6 font-display text-4xl font-bold text-ink md:text-5xl md:leading-tight">
          {article.title}
        </h1>

        <hr className="mb-6 border-border" />

        <div className="mb-6 flex flex-wrap items-center gap-3 text-muted">
          <span className="text-lg font-bold text-ink">{article.category}</span>
          <span aria-hidden="true">&bull;</span>
          <time dateTime={article.created_date}>{formattedDate}</time>
        </div>

        <hr className="mb-8 border-border" />

        <div className="whitespace-pre-wrap text-lg leading-relaxed text-ink">
          {article.content}
        </div>
      </article>

      {/* Bottom Navigation */}
      <div className="mt-12 flex items-center justify-between pb-12">
        <div>
          {prevArticle ? (
            <Link href={`/articles/${prevArticle.id}`}>
              <Button variant="publish">Previous</Button>
            </Link>
          ) : (
            <Button variant="publish" disabled className="disabled:bg-muted disabled:opacity-100">
              Previous
            </Button>
          )}
        </div>

        <ScrollToTopButton />

        <div>
          {nextArticle ? (
            <Link href={`/articles/${nextArticle.id}`}>
              <Button variant="publish">Next</Button>
            </Link>
          ) : (
            <Button variant="publish" disabled className="disabled:bg-muted disabled:opacity-100">
              Next
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
