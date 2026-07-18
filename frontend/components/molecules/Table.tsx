import { Edit, Trash2, Eye } from "lucide-react";
import IconButton from "@/components/atoms/IconButton";
import { Post } from "@/lib/types";

interface TableProps {
  posts: Post[];
  onEdit?: (post: Post) => void;
  onTrash?: (post: Post) => void;
  onView?: (post: Post) => void;
  emptyMessage?: string;
}

export default function Table({ posts, onEdit, onTrash, onView, emptyMessage = "No articles here yet." }: TableProps) {
  if (posts.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-surface py-16 text-center text-sm text-muted">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-bg text-xs uppercase tracking-wide text-muted">
            <th className="px-4 py-3 font-medium">Title</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="w-24 px-4 py-3 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className="border-b border-border last:border-0 hover:bg-bg/60">
              <td className="max-w-xs truncate px-4 py-3 font-medium text-ink">{post.title}</td>
              <td className="px-4 py-3 text-muted">{post.category}</td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1">
                  {onView && (
                    <IconButton icon={Eye} label="View article" onClick={() => onView(post)} />
                  )}
                  {onEdit && (
                                      <IconButton
                                        icon={Edit}
                                        label="Edit article"
                                        tone="edit"
                                        onClick={() => onEdit(post)}
                                      />
                                    )}
                  {onTrash && (
                    <IconButton
                      icon={Trash2}
                      label="Move to trash"
                      tone="danger"
                      onClick={() => onTrash(post)}
                    />
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
