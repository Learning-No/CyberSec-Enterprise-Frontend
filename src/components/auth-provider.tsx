"use client";

import { createContext, useContext, useMemo, useState } from "react";

type User = { id: string; email: string; full_name: string; role: string; is_active: boolean };
type AuthResponse = { access_token: string; token_type: string; expires_in: number; user: User };
type AuthContextValue = {
  user: User | null;
  token: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (fullName: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
};
const AuthContext = createContext<AuthContextValue | null>(null);
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

async function submitAuth(path: string, payload: Record<string, string>): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE}/auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => ({})) as { detail?: unknown } & Partial<AuthResponse>;
  if (!response.ok) {
    const message = typeof body.detail === "string" ? body.detail : "Unable to authenticate. Please try again.";
    throw new Error(message);
  }
  if (!body.access_token || !body.user) throw new Error("The server returned an invalid authentication response.");
  return body as AuthResponse;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<{ token: string; user: User } | null>(null);
  const value = useMemo<AuthContextValue>(() => ({
    user: session?.user ?? null,
    token: session?.token ?? null,
    async signIn(email, password) {
      const result = await submitAuth("login", { email, password });
      setSession({ token: result.access_token, user: result.user });
    },
    async signUp(fullName, email, password) {
      const result = await submitAuth("register", { full_name: fullName, email, password });
      setSession({ token: result.access_token, user: result.user });
    },
    signOut() { setSession(null); },
  }), [session]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
