"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { getProgress } from "@/lib/api";
import type { ProgressSummary } from "@/lib/types";

export default function ProgressPage() {
  const { user, token } = useAuth();
  const [progress, setProgress] = useState<ProgressSummary | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    getProgress(token).then(setProgress).catch(reason => setError(reason instanceof Error ? reason.message : "Unable to read local progress.")).finally(() => setLoading(false));
  }, [token]);

  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  return <main className="workspace">
    <div className="page-heading"><div><div className="eyebrow">Learner analytics</div><h1>My progress</h1><p className="muted">Your completion data is stored locally in this browser&apos;s demo workspace.</p></div><Link className="secondary-button" href="/modules">Continue learning</Link></div>
    {loading && <p className="muted">Loading progress…</p>}
    {error && <p className="form-error">{error}</p>}
    {progress && <>
      <section className="stats-grid">
        <article className="stat-card"><span className="muted">Modules completed</span><strong>{progress.completed_modules}/{progress.total_modules}</strong></article>
        <article className="stat-card"><span className="muted">Overall completion</span><strong>{progress.completion_percent}%</strong></article>
        <article className="stat-card"><span className="muted">Modules remaining</span><strong>{progress.total_modules - progress.completed_modules}</strong></article>
      </section>
      <section className="panel progress-panel"><div className="section-heading"><h2>Curriculum completion</h2><strong>{progress.completion_percent}%</strong></div><div className="progress-track"><div className="progress-fill" style={{ width: `${progress.completion_percent}%` }} /></div></section>
      <section className="panel"><h2>Module status</h2><div className="progress-list">{progress.items.map(item => <div className="progress-row" key={item.module_id}><div><strong>{item.module_id.replaceAll("-", " ")}</strong><span className="muted">{item.assessment_score === null ? "No assessment score" : `Latest score: ${item.assessment_score}%`}</span></div><span className={item.is_completed ? "completion-pill done" : "completion-pill"}>{item.is_completed ? "Completed" : "Not completed"}</span></div>)}</div></section>
    </>}
  </main>;
}
