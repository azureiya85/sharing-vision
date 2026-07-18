export type PostStatus = "publish" | "draft" | "thrash";

export interface Post {
  id: number;
  title: string;
  content: string;
  category: string;
  status: PostStatus;
  created_date: string;
  updated_date: string;
}

export interface PostRequest {
  title: string;
  content: string;
  category: string;
  status: PostStatus;
}

export const STATUS_LABEL: Record<PostStatus, string> = {
  publish: "Published",
  draft: "Draft",
  thrash: "Trashed",
};
