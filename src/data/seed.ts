import type { Post, User } from "../types";

const alice: User = {
  createdAt: "2026-01-15T10:00:00.000Z", // Date fictive du jeu local
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  createdAt: "2026-01-15T10:00:00.000Z", // Date fictive du jeu local
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const adam: User = {
  createdAt: "2026-01-15T10:00:00.000Z", // Date fictive du jeu local
  id: "u-3",
  username: "AdamBiloul",
  displayName: "Adam Biloul",
  avatarUrl: "https://github.com/AdamBiloul.png",
  bio: "Étudiant ingénieur en IA et Big Data - MBDS",
};

export const users: User[] = [alice, bob, adam];
export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: true,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-3",
    kind: "image",
    author: adam,
    content: "Découverte de React et Vite en MBDS !",
    imageUrl: "/favicon.svg",
    createdAt: "2026-12-14T10:00:00Z",
    likes: 25,
    comments: 5,
    likedByMe: false,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "Les composants réutilisables facilitent le développement.",
    createdAt: "2026-12-14T10:30:00Z",
    likes: 18,
    comments: 2,
    likedByMe: true,
  },
  {
    id: "p-5",
    kind: "image",
    author: adam,
    content: "Mon profil GitHub pour suivre mes projets.",
    imageUrl: "https://github.com/AdamBiloul.png",
    createdAt: "2026-12-14T11:00:00Z",
    likes: 36,
    comments: 8,
    likedByMe: false,
  },
];
export const currentUser: User = adam;
