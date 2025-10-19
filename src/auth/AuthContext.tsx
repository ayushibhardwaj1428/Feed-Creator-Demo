import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  getSession,
  getUsers,
  saveSession,
  saveUsers,
  seedDemo,
  type User,
} from "./storage";

type PublicUser = Pick<User, "id" | "email" | "name">;
type AuthCtx = {
  user: PublicUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
};

const Ctx = createContext<AuthCtx | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<PublicUser | null>(null);

  useEffect(() => {
    seedDemo();
    const session = getSession();
    if (session) {
      const u = getUsers().find((u) => u.id === session.userId);
      if (u) setUser({ id: u.id, email: u.email, name: u.name });
    }
  }, []);

  const api: AuthCtx = useMemo(
    () => ({
      user,
      signOut: () => {
        saveSession(null);
        setUser(null);
      },
      signIn: async (email, password) => {
        await new Promise((r) => setTimeout(r, 300));
        const u = getUsers().find(
          (u) =>
            u.email.toLowerCase() === email.toLowerCase() &&
            u.password === password
        );
        if (!u) throw new Error("Invalid credentials");
        saveSession({ userId: u.id });
        setUser({ id: u.id, email: u.email, name: u.name });
      },
      signUp: async (name, email, password) => {
        await new Promise((r) => setTimeout(r, 350));
        const users = getUsers();
        if (users.some((u) => u.email.toLowerCase() === email.toLowerCase()))
          throw new Error("Email already registered");
        const newUser: User = {
          id: crypto.randomUUID(),
          email,
          name,
          password,
        };
        users.push(newUser);
        saveUsers(users);
        saveSession({ userId: newUser.id });
        setUser({ id: newUser.id, email, name });
      },
    }),
    [user]
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
};

export const useAuth = (): AuthCtx => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
