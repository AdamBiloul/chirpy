export interface User {
  id: string;
  username: string;
  displayName: string;
  createdAt: string;
  avatarUrl?: string;
  bio: string;
}

interface BasePost {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  comments?: number;
  likedByMe: boolean;
  favoritedByMe: boolean;
}

export interface TextPost extends BasePost {
  kind?: "text";
}

export interface ImagePost extends BasePost {
  kind: "image";
  imageUrl: string;
}

export type Post = TextPost | ImagePost;
