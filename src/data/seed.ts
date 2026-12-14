import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const adam: User = {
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
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
  },
  {
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
  },
  {
    id: "p-3",
    author: adam,
    content: "Découverte de React et TypeScript en MBDS !",
    createdAt: "2026-12-14T10:00:00Z",
    likes: 25,
    comments: 5,
  },
  {
    id: "p-4",
    author: alice,
    content: "Les composants réutilisables facilitent le développement.",
    createdAt: "2026-12-14T10:30:00Z",
    likes: 18,
    comments: 2,
  },
  {
    id: "p-5",
    author: adam,
    content: "Prochaine étape : construire le fil d'actualité de Chirpy.",
    createdAt: "2026-12-14T11:00:00Z",
    likes: 36,
    comments: 8,
  },
];