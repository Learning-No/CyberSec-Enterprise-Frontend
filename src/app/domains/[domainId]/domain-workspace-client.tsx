"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, ShieldCheck } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { domains, lessons } from "@/content/curriculum";
import { getModules } from "@/lib/api";
import type { ModuleSummary } from "@/lib/types";

export default function DomainWorkspaceClient({ domainId }: { domainId: string }) {
  const { user, token } = useAuth();
  const domain = domains.find((item) => item.id === domainId);
  const [progress, setProgress] = useState<ModuleSummary[]>([]);
  const [progressUnavailable, setProgressUnavailable] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!token) return;
    let active = true;
    getModules(token).then((items) => { if (active) setProgress(items); })
      .catch(() => { if (active) setProgressUnavailable(true); });
    return () => { active = false; };
  }, [token]);

  const modules = useMemo(() => domain
    ? domain.moduleIds.map((id) => lessons.find((lesson) => lesson.id === id)).filter((lesson): lesson is (typeof lessons)[number] => Boolean(lesson))
      .filter((lesson) => `${lesson.title} ${lesson.summary} ${lesson.objectives.join(" ")}`.toLowerCase().includes(query.toLowerCase()))
    : [], [domain, query]);

  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><p className="muted">Sign in to access your learning workspace.</p><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  if (!domain) return <main className="workspace"><section className="panel"><div className="eyebrow">DOMAIN NOT FOUND</div><h1>This learning path is unavailable.</h1><p className="muted">Choose a domain from the curriculum directory.</p><Link className="primary-button" href="/modules">Browse all domains</Link></section></main>;

  const completed = domain.moduleIds.filter((id) => progress.find((item) => item.id === id)?.is_completed).length;

  return <main className="workspace domain-workspace">
    <div className="breadcrumbs"><Link href="/modules">Learning paths</Link><span>/</span><span>{domain.title}</span></div>
    <div className="domain-hero">
      <div className="domain-hero-copy">
        <Link className="domain-back-link" href="/modules"><ArrowLeft size={15}/> All learning paths</Link>
        <div className="eyebrow">LEARNING PATH / {String(domains.findIndex((item) => item.id === domain.id) + 1).padStart(2, "0")}</div>
        <h1>{domain.title}</h1>
        <p>{domain.description}</p>
        <div className="domain-hero-meta"><span><BookOpen size={15}/>{domain.moduleIds.length} modules</span><span><CheckCircle2 size={15}/>{completed} completed</span><span><ShieldCheck size={15}/>Authorized learning</span></div>
      </div>
      <div className="domain-progress-card">
        <span className="terminal-label">PATH STATUS</span>
        <strong>{Math.round((completed / Math.max(domain.moduleIds.length, 1)) * 100)}<small>%</small></strong>
        <div className="progress-track"><div className="progress-fill" style={{ width: `${(completed / Math.max(domain.moduleIds.length, 1)) * 100}%` }}/></div>
        <span className="muted">{completed} of {domain.moduleIds.length} modules completed</span>
      </div>
    </div>

    <section className="domain-module-section" aria-labelledby="domain-modules-title">
      <div className="domain-section-heading">
        <div><div className="eyebrow">YOUR CURRICULUM</div><h2 id="domain-modules-title">Modules in this learning path</h2><p className="muted">Follow the sequence below. Open a module to study its lessons and knowledge check.</p></div>
        <span className="domain-count">{modules.length} shown</span>
      </div>
      <label className="workspace-search domain-search">Filter this learning path<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search within this domain…"/></label>
      {progressUnavailable && <p className="note" role="status">Progress information is unavailable in this preview. All lesson content remains accessible.</p>}
      <div className="domain-module-list">
        {modules.map((lesson, index) => {
          const status = progress.find((item) => item.id === lesson.id);
          return <article className="domain-module-row" key={lesson.id}>
            <div className="domain-module-index">{String(index + 1).padStart(2, "0")}</div>
            <div className="domain-module-main">
              <div className="domain-module-meta"><span>{lesson.level}</span><span><Clock3 size={13}/>{lesson.estimatedMinutes} min</span></div>
              <h3>{lesson.title}</h3>
              <p>{lesson.summary}</p>
              <div className="domain-objectives">{lesson.objectives.slice(0, 2).map((objective) => <span key={objective}>{objective}</span>)}</div>
            </div>
            <div className="domain-module-action"><span className={status?.is_completed ? "completion-pill done" : "completion-pill"}>{status?.is_completed ? "Completed" : "Not started"}</span><Link className="domain-open-link" href={`/modules/${lesson.id}`}>Open module <ArrowRight size={15}/></Link></div>
          </article>;
        })}
      </div>
      {modules.length === 0 && <div className="domain-empty"><BookOpen size={24}/><strong>No matching modules</strong><span>Try another search term.</span></div>}
    </section>
    <div className="domain-footer-note"><ShieldCheck size={17}/><p>Learning content is for authorized education. Any practical validation must use synthetic data or an isolated environment you are explicitly permitted to use.</p></div>
  </main>;
}
