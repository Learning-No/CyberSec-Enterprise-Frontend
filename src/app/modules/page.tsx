"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { domains, lessons } from "@/content/curriculum";

export default function ModulesPage() {
  const { user, token } = useAuth();
  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><p className="muted">Sign in to access your curriculum.</p><Link className="primary-button" href="/login">Sign in</Link></section></main>;

  return <main className="workspace curriculum-directory">
    <div className="page-heading"><div><div className="eyebrow">EOSP / LEARNING DIRECTORY</div><h1>Choose a learning path</h1><p className="muted">Each domain has its own dedicated workspace. Open one to see only its modules, objectives and progress.</p></div><Link className="secondary-button" href="/progress">View progress</Link></div>
    <div className="directory-summary"><div><span className="terminal-label">AVAILABLE PATHS</span><strong>{String(domains.length).padStart(2, "0")}</strong></div><div><span className="terminal-label">CURRICULUM MODULES</span><strong>{String(lessons.length).padStart(2, "0")}</strong></div><div><span className="terminal-label">LEARNING MODE</span><strong>Guided</strong></div></div>
    <section className="directory-grid" aria-label="Learning domains">
      {domains.map((domain, index) => <Link className="directory-domain-card" href={`/domains/${domain.id}`} key={domain.id}>
        <div className="directory-card-top"><span className="directory-index">{String(index + 1).padStart(2, "0")}</span><span className="directory-module-count"><BookOpen size={14}/>{domain.moduleIds.length} modules</span></div>
        <div className="directory-card-body"><span className="terminal-label">LEARNING PATH / {domain.id.toUpperCase()}</span><h2>{domain.title}</h2><p>{domain.description}</p></div>
        <div className="directory-card-footer"><span>Open learning path</span><ChevronRight size={18}/></div>
      </Link>)}
    </section>
    <p className="directory-footnote">Select a path to enter its dedicated workspace. Other domains stay in the directory and will not be mixed into that page.</p>
  </main>;
}
