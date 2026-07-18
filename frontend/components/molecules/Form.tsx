import Input from "@/components/atoms/Input";
import Textarea from "@/components/atoms/Textarea";

export interface FormValues {
  title: string;
  content: string;
  category: string;
}

interface FormProps {
  values: FormValues;
  errors?: Partial<Record<keyof FormValues, string>>;
  onChange: (field: keyof FormValues, value: string) => void;
}

export default function Form({ values, errors, onChange }: FormProps) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-ink">
          Title
        </label>
        <Input
          id="title"
          value={values.title}
          onChange={(e) => onChange("title", e.target.value)}
          error={!!errors?.title}
          placeholder="Give the article a clear, descriptive title"
        />
        <div className="mt-1 flex items-center justify-between text-xs">
          <span className="text-trashed">{errors?.title}</span>
          <span className="text-muted">{values.title.length} / 20 min</span>
        </div>
      </div>

      <div>
        <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-ink">
          Category
        </label>
        <Input
          id="category"
          value={values.category}
          onChange={(e) => onChange("category", e.target.value)}
          error={!!errors?.category}
          placeholder="e.g. Technology"
        />
        <div className="mt-1 text-xs text-trashed">{errors?.category}</div>
      </div>

      <div>
        <label htmlFor="content" className="mb-1.5 block text-sm font-medium text-ink">
          Content
        </label>
        <Textarea
          id="content"
          rows={12}
          value={values.content}
          onChange={(e) => onChange("content", e.target.value)}
          error={!!errors?.content}
          placeholder="Write the article..."
        />
        <div className="mt-1 flex items-center justify-between text-xs">
          <span className="text-trashed">{errors?.content}</span>
          <span className="text-muted">{values.content.length} / 200 min</span>
        </div>
      </div>
    </div>
  );
}
