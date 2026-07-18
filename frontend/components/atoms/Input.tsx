import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export default function Input({ error = false, className = "", ...rest }: InputProps) {
  return (
    <input
      className={`w-full rounded-md border bg-white px-3 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/30 ${
        error ? "border-trashed" : "border-border"
      } ${className}`}
      {...rest}
    />
  );
}
