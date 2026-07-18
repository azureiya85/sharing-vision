import { ReactNode } from "react";
import { FileText, PlusCircle, Eye, LucideIcon } from "lucide-react";
import { Post } from "@/lib/types";

export type Section = "all-posts" | "form" | "preview";

interface NavItem {
  key: Section;
  label: string;
  icon: LucideIcon;
}

interface MainLayoutProps {
  active: Section;
  editingPost: Post | null;
  onNavigate: (section: Section) => void;
  children: ReactNode;
}

export default function MainLayout({ active, editingPost, onNavigate, children }: MainLayoutProps) {
  const navItems: NavItem[] = [
    { key: "all-posts", label: "All Posts", icon: FileText },
    { key: "form", label: editingPost ? "Edit Article" : "Add New", icon: PlusCircle },
    { key: "preview", label: "Preview", icon: Eye },
  ];

  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto max-w-5xl px-6">
          <div className="py-4">
            <span className="font-display text-lg font-semibold text-ink">Sharing Vision</span>
          </div>
          <nav className="flex gap-6">
            {navItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => onNavigate(key)}
                className={`relative flex items-center gap-2 pb-3 text-sm font-medium transition-colors ${
                  active === key ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <Icon size={15} strokeWidth={2} aria-hidden="true" />
                {label}
                {active === key && (
                  <span className="absolute -bottom-px left-0 right-0 h-0.5 bg-accent" aria-hidden="true" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </div>
  );
}
