"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { domains, lessons } from "@/content/curriculum";

export default function DashboardPage() {
  const { user, token, signOut } = useAuth();
  if (!user || !token) return <main className="auth-page"><section className="auth-panel"><div className="eyebrow">Learner workspace</div><h1>Sign in required.</h1><p className="auth-copy">Sign in to view your learner dashboard.</p><Link className="primary-button button-link" href="/login">Go to sign in</Link></section></main>;
  return <main className="workspace">
    <div className="page-heading"><div><div className="eyebrow">Learner workspace · Curriculum v0.2.0</div><h1>Welcome, {user.full_name}.</h1><p className="muted">You are using a local <strong>{user.role}</strong> demo profile. Continue through the complete bundled EOSP curriculum.</p></div><button className="secondary-button" onClick={signOut}>Sign out</button></div>
    <div className="stats-grid">
      <article className="stat-card"><span className="muted">Learning domains</span><strong>{domains.length.toString().padStart(2,"0")}</strong></article>
      <article className="stat-card"><span className="muted">Published modules</span><strong>{lessons.length.toString().padStart(2,"0")}</strong></article>
      <article className="stat-card"><span className="muted">Practical labs</span><strong>Read-only</strong></article>
    </div>
    <section className="domain-grid">
      {domains.map((domain,index)=><Link className="dashboard-domain-link" href={`/modules#${domain.id}`} key={domain.id} aria-label={`Explore ${domain.title} modules`}><article className="module-card dashboard-domain-card"><div className="eyebrow">{String(index+1).padStart(2,"0")} · {domain.id.toUpperCase()}</div><h2>{domain.title}</h2><p>{domain.description}</p><span className="muted">{domain.moduleIds.length} published modules</span><span className="dashboard-domain-cta">Explore domain <span aria-hidden="true">→</span></span></article></Link>)}
    </section>
    <div className="dashboard-actions"><Link className="primary-button" href="/modules">Explore curriculum</Link><Link className="secondary-button" href="/progress">View my progress</Link><Link className="secondary-button" href="/assignments">Assignments</Link><Link className="secondary-button" href="/bookmarks">Saved lessons</Link><Link className="secondary-button" href="/history">Learning history</Link>{(user.role==="instructor"||user.role==="admin")&&<Link className="secondary-button" href="/instructor/assignments">Review queue</Link>}{(user.role==="instructor"||user.role==="admin")&&<Link className="secondary-button" href="/instructor/content-proposals">Propose content</Link>}{user.role==="admin"&&<Link className="secondary-button" href="/admin">Administration</Link>}</div>
    <p className="note">This standalone preview stores progress, bookmarks, practice scores, and notes in this browser only. It does not connect to a server. Practical exercises remain limited to synthetic examples and instructor-provided isolated environments.</p>
  </main>;
}
