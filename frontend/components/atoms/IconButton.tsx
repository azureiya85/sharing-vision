import { ButtonHTMLAttributes } from "react";
import { LucideIcon } from "lucide-react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  label: string;
  tone?: "default" | "danger";
}

export default function IconButton({
  icon: Icon,
  label,
  tone = "default",
  className = "",
  ...rest
}: IconButtonProps) {
  const toneClasses =
    tone === "danger"
      ? "text-muted hover:text-trashed hover:bg-trashed-bg"
      : "text-muted hover:text-accent hover:bg-bg";

  return (
    <button
      aria-label={label}
      title={label}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${toneClasses} ${className}`}
      {...rest}
    >
      <Icon size={16} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
