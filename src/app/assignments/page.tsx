"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { getModules, getMyAssignments, submitAssignment } from "@/lib/api";
import { useAuth } from "@/components/auth-provider";
import type { AssignmentSubmission, ModuleSummary } from "@/lib/types";

export default function AssignmentsPage() {
  const { user, token } = useAuth();
  const [modules, setModules] = useState<ModuleSummary[]>([]);
  const [items, setItems] = useState<AssignmentSubmission[]>([]);
  const [moduleId, setModuleId] = useState("");
  const [title, setTitle] = useState("");
  const [responseText, setResponseText] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!token) { setLoading(false); return; }
    Promise.all([getModules(token), getMyAssignments(token)]).then(([m, a]) => { setModules(m); setItems(a); if (m[0]) setModuleId(m[0].id); })
      .catch(e => setError(e instanceof Error ? e.message : "Unable to load assignments.")).finally(() => setLoading(false));
  }, [token]);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!token) return;
    setBusy(true); setError("");
    try {
      const item = await submitAssignment(token, { module_id: moduleId, title, response_text: responseText });
      setItems(current => [item, ...current]); setTitle(""); setResponseText("");
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to submit assignment."); }
    finally { setBusy(false); }
  }
  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  return <main className="workspace">
    <div className="page-heading"><div><div className="eyebrow">Practice and feedback</div><h1>Assignments</h1><p className="muted">Submit written work for instructor review. Do not include passwords, private records, or other sensitive information.</p></div><Link className="secondary-button" href="/modules">Browse lessons</Link></div>
    <section className="panel"><h2>Submit an assignment</h2><form className="auth-form" onSubmit={handleSubmit}>
      <label>Module<select value={moduleId} onChange={e => setModuleId(e.target.value)} required>{modules.map(m => <option value={m.id} key={m.id}>{m.title}</option>)}</select></label>
      <label>Assignment title<input value={title} onChange={e => setTitle(e.target.value)} minLength={3} maxLength={180} required /></label>
      <label>Your response<textarea value={responseText} onChange={e => setResponseText(e.target.value)} minLength={20} maxLength={12000} rows={7} required placeholder="Explain the concepts, evidence, and defensive recommendations…" /></label>
      <button className="primary-button" disabled={busy || !moduleId || responseText.trim().length < 20}>{busy ? "Submitting…" : "Submit for review"}</button>
    </form></section>
    {error && <p className="form-error" role="alert">{error}</p>}
    <section className="panel"><h2>Submission history</h2>{loading && <p className="muted">Loading…</p>}{!loading && items.length === 0 && <p className="muted">No assignments submitted yet.</p>}
      <div className="progress-list">{items.map(item => <article className="progress-row" key={item.id}><div><strong>{item.title}</strong><span className="muted">{item.module_id} · {new Date(item.created_at).toLocaleDateString()}</span>{item.feedback && <p className="muted">Instructor feedback: {item.feedback}</p>}</div><span className="completion-pill">{item.status.replaceAll("_", " ")}</span></article>)}</div>
    </section>
  </main>;
}
