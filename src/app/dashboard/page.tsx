"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { domains, lessons } from "@/content/curriculum";

export default function DashboardPage() {
  const { user } = useAuth();
  return <main className="workspace">
    <div className="page-heading"><div><div className="eyebrow">OPEN LEARNING WORKSPACE · CURRICULUM V1.0</div><h1>Welcome to EOSP.</h1><p className="muted">Explore the curriculum without creating an account. Choose a learning path and continue at your own pace.</p></div></div>
    <div className="stats-grid">
      <article className="stat-card"><span className="muted">Learning domains</span><strong>{domains.length.toString().padStart(2,"0")}</strong></article>
      <article className="stat-card"><span className="muted">Published modules</span><strong>{lessons.length.toString().padStart(2,"0")}</strong></article>
      <article className="stat-card"><span className="muted">Practical labs</span><strong>Read-only</strong></article>
    </div>
    <section className="domain-grid">
      {domains.map((domain,index)=><Link className="dashboard-domain-link" href={`/domains/${domain.id}`} key={domain.id} aria-label={`Explore ${domain.title} modules`}><article className="module-card dashboard-domain-card"><div className="eyebrow">{String(index+1).padStart(2,"0")} · {domain.id.toUpperCase()}</div><h2>{domain.title}</h2><p>{domain.description}</p><span className="muted">{domain.moduleIds.length} published modules</span><span className="dashboard-domain-cta">Explore domain <span aria-hidden="true">→</span></span></article></Link>)}
    </section>
    <div className="dashboard-actions"><Link className="primary-button" href="/modules">Explore curriculum</Link><Link className="secondary-button" href="/progress">View my progress</Link><Link className="secondary-button" href="/assignments">Assignments</Link><Link className="secondary-button" href="/bookmarks">Saved lessons</Link><Link className="secondary-button" href="/history">Learning history</Link>{(user.role==="instructor"||user.role==="admin")&&<Link className="secondary-button" href="/instructor/assignments">Review queue</Link>}{(user.role==="instructor"||user.role==="admin")&&<Link className="secondary-button" href="/instructor/content-proposals">Propose content</Link>}{user.role==="admin"&&<Link className="secondary-button" href="/admin">Administration</Link>}</div>
    <p className="note">Open-access preview: progress, bookmarks, practice scores and notes are stored in this browser only. Practical exercises remain limited to synthetic examples and isolated environments you are explicitly permitted to use.</p>
  </main>;
}
