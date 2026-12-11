"use client";

import { createContext, useContext, useMemo } from "react";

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

// Open-access preview identity. This is a UI convenience, not authentication.
const previewUser: User = {
  id: "eosp-public-learner",
  email: "guest@eosp.local",
  full_name: "Guest Learner",
  role: "learner",
  is_active: true,
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const value = useMemo<AuthContextValue>(() => ({
    user: previewUser,
    token: "eosp-public-preview",
    isReady: true,
    async signIn() {},
    async signUp() {},
    signOut() {},
  }), []);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
