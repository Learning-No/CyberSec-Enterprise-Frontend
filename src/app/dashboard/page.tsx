"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";

export default function DashboardPage() {
  const { user, token, signOut } = useAuth();
  if (!user || !token) return <main className="auth-page"><section className="auth-panel"><div className="eyebrow">Learner workspace</div><h1>Sign in required.</h1><p className="auth-copy">Sign in to view your learner dashboard.</p><Link className="primary-button button-link" href="/login">Go to sign in</Link></section></main>;
  return <main className="auth-page"><section className="auth-panel">
    <div className="eyebrow">Learner workspace</div><h1>Welcome, {user.full_name}.</h1>
    <p className="auth-copy">Your account is active with <strong>{user.role}</strong> access.</p>
    <div className="grid">
      <article className="card"><h2>VAPT</h2><p>Web, API, network, Android, and infrastructure security foundations.</p></article>
      <article className="card"><h2>Enterprise Security</h2><p>Identity, operating systems, infrastructure, and cloud security.</p></article>
      <article className="card"><h2>Red Team Concepts</h2><p>Governed simulation, detection validation, and reporting.</p></article>
      <article className="card"><h2>AI Security</h2><p>Secure AI design, risk assessment, and responsible evaluation.</p></article>
    </div>
    <p className="note">Learning content is being prepared. Practical labs remain disabled until isolated infrastructure is available.</p>
    <button className="secondary-button" onClick={signOut}>Sign out</button>
  </section></main>;
}
