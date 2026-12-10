"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type User = { id: string; email: string; full_name: string; role: string; is_active: boolean };
type AuthContextValue = {
  user: User | null;
  token: string | null;
  isReady: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (fullName: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
};
const AuthContext = createContext<AuthContextValue | null>(null);
const SESSION_KEY = "eosp-standalone-session-v1";
const DEMO_USERS_KEY = "eosp-standalone-users-v1";

function roleFor(email: string) {
  if (email.toLowerCase() === "admin@eosp.local") return "admin";
  if (email.toLowerCase() === "instructor@eosp.local") return "instructor";
  return "learner";
}
function nameFor(email: string) {
  if (email.toLowerCase() === "admin@eosp.local") return "EOSP Demo Administrator";
  if (email.toLowerCase() === "instructor@eosp.local") return "EOSP Demo Instructor";
  return email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, value => value.toUpperCase());
}
function createSession(email: string, fullName?: string): { token: string; user: User } {
  const normalized = email.trim().toLowerCase();
  return {
    token: "eosp-local-demo-session",
    user: { id: normalized === "admin@eosp.local" ? "demo-admin" : normalized === "instructor@eosp.local" ? "demo-instructor" : normalized === "learner@eosp.local" ? "demo-learner" : `local-${normalized}`, email: normalized, full_name: fullName?.trim() || nameFor(normalized), role: roleFor(normalized), is_active: true }
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<{ token: string; user: User } | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) setSession(JSON.parse(stored) as { token: string; user: User });
    } catch {
      localStorage.removeItem(SESSION_KEY);
    } finally {
      setIsReady(true);
    }
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user: session?.user ?? null,
    token: session?.token ?? null,
    isReady,
    async signIn(email, password) {
      if (!email.trim() || !password) throw new Error("Enter an email address and password to open the local demo.");
      const next = createSession(email);
      setSession(next);
      localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    },
    async signUp(fullName, email, password) {
      if (fullName.trim().length < 2) throw new Error("Enter your name.");
      if (!email.includes("@")) throw new Error("Enter a valid email address.");
      if (password.length < 12) throw new Error("Use at least 12 characters for the demo password.");
      const next = createSession(email, fullName);
      next.user.role = "learner";
      setSession(next);
      localStorage.setItem(SESSION_KEY, JSON.stringify(next));
      const existing = JSON.parse(localStorage.getItem(DEMO_USERS_KEY) || "[]") as User[];
      if (!existing.some(user => user.email === next.user.email)) {
        existing.push(next.user);
        localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(existing));
      }
    },
    signOut() {
      setSession(null);
      localStorage.removeItem(SESSION_KEY);
    },
  }), [session, isReady]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
