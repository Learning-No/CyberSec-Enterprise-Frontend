"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getLearningHistory } from "@/lib/api";
import { useAuth } from "@/components/auth-provider";
import type { LearningHistoryItem } from "@/lib/types";

export default function LearningHistoryPage() {
  const { user, token } = useAuth();
  const [items, setItems] = useState<LearningHistoryItem[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!token) { setLoading(false); return; }
    getLearningHistory(token).then(setItems).catch(e => setError(e instanceof Error ? e.message : "Unable to load learning history.")).finally(() => setLoading(false));
  }, [token]);
  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  return <main className="workspace">
    <div className="page-heading"><div><div className="eyebrow">Learning activity</div><h1>Learning history</h1><p className="muted">Your recorded module completions and latest assessment scores.</p></div><Link className="secondary-button" href="/progress">Progress overview</Link></div>
    {loading && <p className="muted">Loading activity…</p>}{error && <p className="form-error">{error}</p>}
    {!loading && items.length === 0 && <section className="panel"><p className="muted">Your learning activity will appear here after you complete a module or submit an assessment.</p></section>}
    <section className="panel"><div className="progress-list">{items.map(item => <div className="progress-row" key={item.module_id}><div><strong>{item.module_id.replaceAll("-", " ")}</strong><span className="muted">Last updated {new Date(item.updated_at).toLocaleString()}</span><span className="muted">{item.assessment_score === null ? "No assessment score" : `Latest score: ${item.assessment_score}%`}</span></div><span className={item.is_completed ? "completion-pill done" : "completion-pill"}>{item.is_completed ? "Completed" : "In progress"}</span></div>)}</div></section>
  </main>;
}
