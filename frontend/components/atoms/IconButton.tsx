import { ButtonHTMLAttributes } from "react";
import { LucideIcon } from "lucide-react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  label: string;
  tone?: "default" | "danger" | "edit";
}

export default function IconButton({
  icon: Icon,
  label,
  tone = "default",
  className = "",
  ...rest
}: IconButtonProps) {
  let toneClasses = "text-muted hover:text-accent hover:bg-bg";

  if (tone === "danger") {
    toneClasses = "text-muted hover:text-trashed hover:bg-trashed-bg";
  } else if (tone === "edit") {
    toneClasses = "text-muted hover:text-published hover:bg-published-bg";
  }

  return (
    <button
      aria-label={label}
      title={label}
      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors ${toneClasses} ${className}`}
      {...rest}
    >
      <Icon size={16} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
