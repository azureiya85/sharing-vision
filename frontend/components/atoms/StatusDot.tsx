import { PostStatus, STATUS_LABEL } from "@/lib/types";

const DOT_CLASS: Record<PostStatus, string> = {
  publish: "bg-published",
  draft: "bg-draft",
  thrash: "bg-trashed",
};

interface StatusDotProps {
  status: PostStatus;
  showLabel?: boolean;
  className?: string;
}

export default function StatusDot({ status, showLabel = true, className = "" }: StatusDotProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${DOT_CLASS[status]}`} aria-hidden="true" />
      {showLabel && <span>{STATUS_LABEL[status]}</span>}
    </span>
  );
}
