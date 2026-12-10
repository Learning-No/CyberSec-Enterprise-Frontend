"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";

export default function DashboardPage() {
  const { user, token, signOut } = useAuth();
  if (!user || !token) return <main className="auth-page"><section className="auth-panel"><div className="eyebrow">Learner workspace</div><h1>Sign in required.</h1><p className="auth-copy">Sign in to view your learner dashboard.</p><Link className="primary-button button-link" href="/login">Go to sign in</Link></section></main>;
  return <main className="workspace">
    <div className="page-heading"><div><div className="eyebrow">Learner workspace</div><h1>Welcome, {user.full_name}.</h1><p className="muted">Your account is active with <strong>{user.role}</strong> access.</p></div><button className="secondary-button" onClick={signOut}>Sign out</button></div>
    <div className="stats-grid">
      <article className="stat-card"><span className="muted">Learning domains</span><strong>04</strong></article>
      <article className="stat-card"><span className="muted">Curriculum modules</span><strong>16</strong></article>
      <article className="stat-card"><span className="muted">Lab environment</span><strong>Not enabled</strong></article>
    </div>
    <section className="domain-grid">
      <article className="module-card"><div className="eyebrow">01 · VAPT</div><h2>Security assessment foundations</h2><p>Web, API, network, Android, and infrastructure security review.</p></article>
      <article className="module-card"><div className="eyebrow">02 · Enterprise</div><h2>Enterprise security</h2><p>Identity, operating systems, internal networks, and cloud security.</p></article>
      <article className="module-card"><div className="eyebrow">03 · Red Team</div><h2>Governed simulation</h2><p>Exercise planning, detection validation, and professional reporting.</p></article>
      <article className="module-card"><div className="eyebrow">04 · AI Security</div><h2>AI and LLM security</h2><p>Secure AI design, data boundaries, agent permissions, and evaluation.</p></article>
    </section>
    <div className="dashboard-actions"><Link className="primary-button" href="/modules">Open curriculum</Link><Link className="secondary-button" href="/progress">View my progress</Link><Link className="secondary-button" href="/assignments">Assignments</Link><Link className="secondary-button" href="/bookmarks">Saved lessons</Link><Link className="secondary-button" href="/history">Learning history</Link>{(user.role === "instructor" || user.role === "admin") && <Link className="secondary-button" href="/instructor/assignments">Review queue</Link>}{(user.role === "instructor" || user.role === "admin") && <Link className="secondary-button" href="/instructor/content-proposals">Propose content</Link>}{user.role === "admin" && <Link className="secondary-button" href="/admin">Administration</Link>}</div>
    <p className="note">Practical labs remain disabled until isolated infrastructure, access controls, and safe reset procedures are ready.</p>
  </main>;
}
