export type BoardCategory = "Board 1" | "Board 2" | "Board 3";

export interface Post {
  id: string;
  title: string;
  body: string;
  author: string;
  color: string;
  category: string;
  rotation: number;
  x_pos: number;
  y_pos: number;
  created_at: string;
  likes?: number;
}

export interface ReplyContent {
  text: string;
  author: string;
}

export interface Reply {
  reply_id: string;
  post_id: string;
  content: ReplyContent;
  is_author_hidden: boolean;
  user_id: string;
  likes: number;
  created_at: string;
}
