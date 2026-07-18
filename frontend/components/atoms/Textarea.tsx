import { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export default function Textarea({ error = false, className = "", ...rest }: TextareaProps) {
  return (
    <textarea
      className={`w-full rounded-md border bg-white px-3 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/30 ${
        error ? "border-trashed" : "border-border"
      } ${className}`}
      {...rest}
    />
  );
}
