"use client";

import { useEffect, ReactNode } from "react";
import Button from "@/components/atoms/Button";

interface PopUpWindowProps {
  isOpen: boolean;
  title?: string;
  children: ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  isDestructive?: boolean;
}

export default function PopUpWindow({
  isOpen,
  title,
  children,
  onConfirm,
  onCancel,
  confirmText = "Yes",
  cancelText = "No",
  loading = false,
  isDestructive = false,
}: PopUpWindowProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm p-4">
      <div
        className="w-full max-w-md animate-in fade-in zoom-in-95 rounded-xl border border-border bg-surface p-6 shadow-xl"
        role="dialog"
        aria-modal="true"
      >
        {title && <h3 className="mb-2 text-lg font-semibold text-ink">{title}</h3>}

        <div className="mb-6 text-sm text-muted">
          {children}
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            {cancelText}
          </Button>
          <Button
            variant={isDestructive ? "danger" : "primary"}
            onClick={onConfirm}
            loading={loading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}
