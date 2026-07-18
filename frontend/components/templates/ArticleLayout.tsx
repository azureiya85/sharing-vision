import { ReactNode } from "react";
import Link from "next/link";
import Button from "@/components/atoms/Button";

interface ArticleLayoutProps {
  children: ReactNode;
}

export default function ArticleLayout({ children }: ArticleLayoutProps) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="mx-auto max-w-8xl px-6 py-8">

        {/* Top Right: Back To Home */}
        <div className="mb-8 flex justify-end">
          <Link href="/">
            <Button variant="secondary">Back To Home</Button>
          </Link>
        </div>

        <main>{children}</main>

      </div>
    </div>
  );
}
