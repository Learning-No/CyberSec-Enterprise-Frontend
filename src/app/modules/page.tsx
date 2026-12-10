"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { getModules } from "@/lib/api";
import type { ModuleSummary } from "@/lib/types";

const domainLabels: Record<string, string> = {
  vapt: "VAPT",
  enterprise: "Enterprise Offensive Security",
  "red-team": "Red Team Operations",
  "ai-security": "AI & LLM Security",
};

export default function ModulesPage() {
  const { user, token } = useAuth();
  const [modules, setModules] = useState<ModuleSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    getModules(token).then(setModules).catch(reason => setError(reason instanceof Error ? reason.message : "Unable to load modules.")).finally(() => setLoading(false));
  }, [token]);

  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><p className="muted">Sign in to access your curriculum.</p><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  const domains = ["vapt", "enterprise", "red-team", "ai-security"];
  return <main className="workspace">
    <div className="page-heading"><div><div className="eyebrow">Your curriculum</div><h1>Learning modules</h1><p className="muted">A structured path across four security domains and 16 modules.</p></div><Link className="secondary-button" href="/progress">View progress</Link></div>
    {loading && <p className="muted">Loading curriculum…</p>}
    {error && <p className="form-error" role="alert">{error}</p>}
    {!loading && !error && domains.map(domain => {
      const group = modules.filter(module => module.domain === domain);
      return <section className="module-group" key={domain}>
        <div className="section-heading"><h2>{domainLabels[domain]}</h2><span className="muted">{group.filter(item => item.is_completed).length}/{group.length} completed</span></div>
        <div className="module-grid">{group.map(module => <article className="module-card" key={module.id}>
          <div className="module-card-top"><span className="eyebrow">{module.level}</span><span className={module.is_completed ? "completion-pill done" : "completion-pill"}>{module.is_completed ? "Completed" : "Not started"}</span></div>
          <h3>{module.title}</h3>
          <ul>{module.objectives.slice(0, 2).map(objective => <li key={objective}>{objective}</li>)}</ul>
          {module.assessment_score !== null && <p className="muted">Latest assessment: {module.assessment_score}%</p>}
          <Link className="text-link" href={`/modules/${module.id}`}>Open module →</Link>
        </article>)}</div>
      </section>;
    })}
  </main>;
}
