"use client";

import * as React from "react";
import { seedDemoIfEmpty } from "@/lib/seed";

export interface User {
  name: string;
  email: string;
  provider: "google" | "facebook" | "email";
  avatar?: string;
}

interface AuthCtx {
  user: User | null;
  /** Modal'ı aç. action verirsen, başlığı ona göre değişir ("teklif" / "soru" vs). */
  openLogin: (action?: string) => void;
  closeLogin: () => void;
  loginAs: (u: User) => void;
  logout: () => void;
  loginAction: string | null;
  isLoginOpen: boolean;
}

const AuthContext = React.createContext<AuthCtx | null>(null);

const STORAGE_KEY = "punto.user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [isLoginOpen, setOpen] = React.useState(false);
  const [loginAction, setAction] = React.useState<string | null>(null);

  // ilk yüklemede localStorage'dan oturum oku + demo veriyi seed'le
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    seedDemoIfEmpty();
  }, []);

  const openLogin = React.useCallback((action?: string) => {
    setAction(action ?? null);
    setOpen(true);
  }, []);
  const closeLogin = React.useCallback(() => setOpen(false), []);

  const loginAs = React.useCallback((u: User) => {
    setUser(u);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(u)); } catch {}
    setOpen(false);
  }, []);

  const logout = React.useCallback(() => {
    setUser(null);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  }, []);

  const value = React.useMemo<AuthCtx>(
    () => ({ user, openLogin, closeLogin, loginAs, logout, loginAction, isLoginOpen }),
    [user, openLogin, closeLogin, loginAs, logout, loginAction, isLoginOpen]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

/**
 * Login zorunlu aksiyon için helper:
 *   const guarded = useRequireAuth();
 *   <button onClick={() => guarded("teklif", () => doStuff())}>...</button>
 */
export function useRequireAuth() {
  const { user, openLogin } = useAuth();
  return React.useCallback(
    (action: string, fn: () => void) => {
      if (user) fn();
      else openLogin(action);
    },
    [user, openLogin]
  );
}
