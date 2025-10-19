import { createContext, useContext, useState, useCallback } from "react";
import AuthModal from "../components/AuthModal";

type Mode = "signin" | "signup";
type Ctx = { open: (mode?: Mode) => void; close: () => void };

const Ctx = createContext<Ctx | null>(null);

export const AuthModalProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, set] = useState<{ open: boolean; mode: Mode }>({
    open: false,
    mode: "signin",
  });
  const open = useCallback(
    (mode: Mode = "signin") => set({ open: true, mode }),
    []
  );
  const close = useCallback(() => set((s) => ({ ...s, open: false })), []);

  return (
    <Ctx.Provider value={{ open, close }}>
      {children}
      <AuthModal open={state.open} mode={state.mode} onClose={close} />
    </Ctx.Provider>
  );
};

export const useAuthModal = (): Ctx => {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error("useAuthModal must be used within AuthModalProvider");
  return ctx;
};
