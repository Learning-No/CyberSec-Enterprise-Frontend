"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { getModules } from "@/lib/api";
import type { ModuleSummary } from "@/lib/types";
import { domains, lessons } from "@/content/curriculum";

export default function ModulesPage() {
  const { user, token } = useAuth();
  const [progress, setProgress] = useState<ModuleSummary[]>([]);
  const [progressUnavailable, setProgressUnavailable] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!token) return;
    let active = true;
    getModules(token).then(items => { if (active) setProgress(items); })
      .catch(() => { if (active) setProgressUnavailable(true); });
    return () => { active = false; };
  }, [token]);

  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><p className="muted">Sign in to access your curriculum.</p><Link className="primary-button" href="/login">Sign in</Link></section></main>;

  return <main className="workspace">
    <div className="page-heading"><div><div className="eyebrow">Canonical curriculum · v{ "0.2.0" }</div><h1>Learning modules</h1><p className="muted">Explore the full 16-module curriculum. Search by title, topic, or learning objective.</p></div><Link className="secondary-button" href="/progress">View progress</Link></div>
    <div className="workspace-toolbar"><label className="workspace-search">Search curriculum<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search modules and topics…" /></label><span className="muted">{lessons.filter(item => `${item.title} ${item.summary} ${item.objectives.join(" ")}`.toLowerCase().includes(query.toLowerCase())).length} matching modules</span></div>
    {progressUnavailable && <p className="note" role="status">Local progress could not be read. Curriculum content remains available.</p>}
    {domains.map(domain => {
      const group = domain.moduleIds.map(id => lessons.find(lesson => lesson.id === id)).filter((lesson): lesson is (typeof lessons)[number] => Boolean(lesson)).filter(lesson => `${lesson.title} ${lesson.summary} ${lesson.objectives.join(" ")}`.toLowerCase().includes(query.toLowerCase()));
      if (group.length === 0) return null;
      const completed = group.filter(lesson => progress.find(item => item.id === lesson.id)?.is_completed).length;
      return <section className="module-group" id={domain.id} key={domain.id}>
        <div className="section-heading"><div><div className="eyebrow">{domain.id.replace("-", " ").toUpperCase()}</div><h2>{domain.title}</h2><p className="muted">{domain.description}</p></div><span className="muted">{completed}/{group.length} completed</span></div>
        <div className="module-grid">{group.map(lesson => {
          const status = progress.find(item => item.id === lesson.id);
          return <article className="module-card" key={lesson.id}>
            <div className="module-card-top"><span className="eyebrow">{lesson.level} · {lesson.estimatedMinutes} min</span><span className={status?.is_completed ? "completion-pill done" : "completion-pill"}>{status?.is_completed ? "Completed" : "Available"}</span></div>
            <h3>{lesson.title}</h3><p className="muted">{lesson.summary}</p>
            <ul>{lesson.objectives.slice(0, 3).map(objective => <li key={objective}>{objective}</li>)}</ul>
            {status?.assessment_score !== null && status?.assessment_score !== undefined && <p className="muted">Latest assessment: {status.assessment_score}%</p>}
            <Link className="text-link" href={`/modules/${lesson.id}`}>Open lesson →</Link>
          </article>;
        })}</div>
      </section>;
    })}
  </main>;
}
