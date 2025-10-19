import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { deletePosts, getPosts, savePosts } from "../auth/storage";
import { useAuth } from "../auth/AuthContext";

export type Post = {
  id: string;
  author: { id: string; name: string };
  content: string;
  createdAt: number;
};

type Ctx = { posts: Post[]; addPost: (content: string) => void; clearPosts: () => void };

const Ctx = createContext<Ctx | null>(null);

export const PostsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const { user } = useAuth();
  useEffect(() => {
    setPosts(getPosts());
  }, []);
  useEffect(() => {
    savePosts(posts);
  }, [posts]);

  const api: Ctx = useMemo(
    () => ({
      posts,
      addPost: (content: string) => {
        if (!user) return;
        const p: Post = {
          id: crypto.randomUUID(),
          author: { id: user.id, name: user.name },
          content,
          createdAt: Date.now(),
        };
        setPosts((prev) => [p, ...prev]);
      },
    clearPosts: () => {
    setPosts([])          
    deletePosts()         
  },
    }),
    [posts, user]
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
};

export const usePosts = (): Ctx => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePosts must be used within PostsProvider");
  return ctx;
};
