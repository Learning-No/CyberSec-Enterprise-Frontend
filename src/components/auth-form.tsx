"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { useAuth } from "./auth-provider";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { signIn, signUp, user } = useAuth();
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const registering = mode === "register";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (registering) await signUp(fullName.trim(), email.trim(), password);
      else await signIn(email.trim(), password);
      router.push("/dashboard");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  if (user) return <section className="auth-panel"><p>You are signed in as <strong>{user.full_name}</strong>.</p><Link className="text-link" href="/dashboard">Open dashboard</Link></section>;

  return <section className="auth-panel">
    <div className="eyebrow">{registering ? "Create local learner profile" : "Standalone demo access"}</div>
    <h1>{registering ? "Join EOSP." : "Explore the workspace."}</h1>
    <p className="auth-copy">{registering ? "Create a browser-only learner profile. Your activity stays on this device." : "Use the local demo workspace to explore lessons and interactions without a server."}</p>
    <div className="note" role="note">
      <strong>Local demo accounts</strong>
      <p>Administrator: admin@eosp.local</p>
      <p>Instructor: instructor@eosp.local</p>
      <p>Learner: learner@eosp.local</p>
      <small>Enter any password for these demo accounts. Demo roles are simulated locally and provide no real account security or server permissions.</small>
    </div>
    <form onSubmit={handleSubmit} className="auth-form">
      {registering && <label>Full name<input autoComplete="name" value={fullName} onChange={event => setFullName(event.target.value)} minLength={2} maxLength={120} required /></label>}
      <label>Email address<input type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} required placeholder="name@example.com" /></label>
      <label>Password<input type="password" autoComplete={registering ? "new-password" : "current-password"} value={password} onChange={event => setPassword(event.target.value)} minLength={registering ? 12 : 1} maxLength={128} required />{registering && <small>Use at least 12 characters. This demo does not send or store your password.</small>}</label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="primary-button" type="submit" disabled={busy}>{busy ? "Opening workspace…" : registering ? "Create local profile" : "Open workspace"}</button>
    </form>
    <p className="auth-switch">{registering ? "Already have a local profile?" : "New to EOSP?"} <Link className="text-link" href={registering ? "/login" : "/register"}>{registering ? "Sign in" : "Create a profile"}</Link></p>
    <p className="auth-footnote">Standalone preview only. No backend connection, remote account, or secure authentication is active. Clearing this browser&apos;s site data resets the demo.</p>
  </section>;
}
