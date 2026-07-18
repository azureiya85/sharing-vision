import StatusDot from "@/components/atoms/StatusDot";
import { PostStatus } from "@/lib/types";

interface TabsProps {
  active: PostStatus;
  onChange: (status: PostStatus) => void;
  counts: Record<PostStatus, number>;
}

const TAB_ORDER: PostStatus[] = ["publish", "draft", "thrash"];

export default function Tabs({ active, onChange, counts }: TabsProps) {
  return (
    <div className="flex gap-6 border-b border-border">
      {TAB_ORDER.map((status) => (
        <button
          key={status}
          onClick={() => onChange(status)}
          className={`relative flex items-center gap-2 pb-3 text-sm font-medium transition-colors ${
            active === status ? "text-ink" : "text-muted hover:text-ink"
          }`}
        >
          <StatusDot status={status} />
          <span className="text-xs text-muted">{counts[status]}</span>
          {active === status && <span className="absolute -bottom-px left-0 right-0 h-0.5 bg-accent" />}
        </button>
      ))}
    </div>
  );
}
