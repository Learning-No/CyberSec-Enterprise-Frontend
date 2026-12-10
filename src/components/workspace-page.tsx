"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";

type Item = { title: string; description: string; status?: string; detail?: string };
type Props = { eyebrow: string; title: string; description: string; items: Item[]; notice?: string };

export function WorkspacePage({ eyebrow, title, description, items, notice }: Props) {
  const { user, token } = useAuth();
  if (!user || !token) return <main className="workspace"><section className="panel"><div className="eyebrow">EOSP workspace</div><h1>Sign in required</h1><p className="muted">Sign in to access this area of your learning workspace.</p><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  return <main className="workspace feature-workspace">
    <div className="breadcrumbs"><Link href="/dashboard">Workspace</Link><span>/</span><span>{title}</span></div>
    <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p className="muted">{description}</p></div><Link className="secondary-button" href="/dashboard">Back to overview</Link></div>
    {notice && <div className="note" role="status">{notice}</div>}
    <section className="feature-card-grid">
      {items.map((item, index) => <article className="module-card feature-card" key={item.title}>
        <div className="feature-card-top"><span className="feature-index">{String(index + 1).padStart(2,"0")}</span><span className="completion-pill">{item.status ?? "Available"}</span></div>
        <h2>{item.title}</h2><p>{item.description}</p>{item.detail && <small className="muted">{item.detail}</small>}
      </article>)}
    </section>
    <p className="auth-footnote">Workspace access follows your account role. Practical exercises must remain within explicitly authorized environments.</p>
  </main>;
}
