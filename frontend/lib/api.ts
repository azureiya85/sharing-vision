import { Post, PostRequest } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL && typeof window !== "undefined") {
  console.error(
    "NEXT_PUBLIC_API_URL is not set. Add it to .env.local, e.g. NEXT_PUBLIC_API_URL=http://localhost:8080"
  );
}

export class ApiError extends Error {
  status: number;
  messages: string[];

  constructor(status: number, messages: string[]) {
    super(messages.join(", "));
    this.name = "ApiError";
    this.status = status;
    this.messages = messages;
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const text = await res.text();
  const body = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const messages: string[] = body?.errors ?? (body?.error ? [body.error] : ["Something went wrong"]);
    throw new ApiError(res.status, messages);
  }

  return body as T;
}

export function listArticles(limit: number, offset: number): Promise<Post[]> {
  return request<Post[]>(`/article/${limit}/${offset}`);
}

export function getArticle(id: number): Promise<Post> {
  return request<Post>(`/article/${id}`);
}

export async function createArticle(data: PostRequest): Promise<Post> {
  const res = await request<{ message: string; data: Post }>(`/article/`, {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function updateArticle(id: number, data: PostRequest): Promise<Post> {
  const res = await request<{ message: string; data: Post }>(`/article/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
  return res.data;
}

export function deleteArticle(id: number): Promise<{ message: string }> {
  return request<{ message: string }>(`/article/${id}`, { method: "DELETE" });
}
