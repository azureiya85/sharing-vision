"use client";

import { useState } from "react";
import Button from "@/components/atoms/Button";
import { toast } from "sonner";
import Form, { FormValues } from "@/components/molecules/Form";
import { Post, PostRequest, PostStatus } from "@/lib/types";
import { createArticle, updateArticle, ApiError } from "@/lib/api";

interface BlogFormProps {
  post?: Post | null;
  onSuccess: () => void;
}

interface FormErrors {
  title?: string;
  content?: string;
  category?: string;
  general?: string;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.title.trim()) errors.title = "Title is required";
  else if (values.title.trim().length < 20) errors.title = "Title must be at least 20 characters";

  if (!values.content.trim()) errors.content = "Content is required";
  else if (values.content.trim().length < 200) errors.content = "Content must be at least 200 characters";

  if (!values.category.trim()) errors.category = "Category is required";
  else if (values.category.trim().length < 3) errors.category = "Category must be at least 3 characters";

  return errors;
}

export default function BlogForm({ post, onSuccess }: BlogFormProps) {
  const isEditing = !!post;

  const [values, setValues] = useState<FormValues>({
    title: post?.title ?? "",
    content: post?.content ?? "",
    category: post?.category ?? "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState<PostStatus | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
  };

  const submit = async (status: PostStatus) => {
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.warning("Please fix the errors in the form."); // Form validation toast
      return;
    }
    setErrors({});
    setSubmitting(status);

    const payload: PostRequest = { ...values, status };

    try {
      if (isEditing && post) {
        await updateArticle(post.id, payload);
        toast.success(`Article successfully updated as ${status}.`); // Success toast
      } else {
        await createArticle(payload);
        toast.success(`Article successfully created as ${status}.`); // Success toast
      }
      onSuccess();
    } catch (err) {
      const errorMsg = err instanceof ApiError ? err.messages.join(" · ") : "Something went wrong.";
      toast.error(errorMsg); // Error toast
      setErrors({ general: errorMsg });
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div className="max-w-2xl">
      <h2 className="mb-6 font-display text-xl font-semibold text-ink">
        {isEditing ? "Edit article" : "Add new article"}
      </h2>

      {errors.general && (
        <div className="mb-5 rounded-md border border-trashed bg-trashed-bg px-4 py-3 text-sm text-trashed">
          {errors.general}
        </div>
      )}

      <Form values={values} errors={errors} onChange={handleChange} />

      <div className="mt-6 flex items-center gap-3">
        <Button variant="publish" loading={submitting === "publish"} onClick={() => submit("publish")}>
          Publish
        </Button>
        <Button variant="draft" loading={submitting === "draft"} onClick={() => submit("draft")}>
          Draft
        </Button>
      </div>
    </div>
  );
}
