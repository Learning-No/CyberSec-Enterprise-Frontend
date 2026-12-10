"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { getModules, submitContentProposal } from "@/lib/api";
import type { ModuleSummary } from "@/lib/types";

export default function ContentProposalPage() {
  const { user, token } = useAuth();
  const [modules, setModules] = useState<ModuleSummary[]>([]);
  const [moduleId, setModuleId] = useState("");
  const [title, setTitle] = useState("");
  const [version, setVersion] = useState("0.3.0");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!token || (user?.role !== "instructor" && user?.role !== "admin")) { setLoading(false); return; }
    getModules(token).then(result => { setModules(result); if (result[0]) setModuleId(result[0].id); })
      .catch(e => setError(e instanceof Error ? e.message : "Unable to load modules.")).finally(() => setLoading(false));
  }, [token, user?.role]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!token) return;
    setBusy(true); setError(""); setNotice("");
    try {
      await submitContentProposal(token, { module_id: moduleId, title, version, change_notes: notes });
      setNotice("Your proposal has been submitted to the administrator review queue.");
      setTitle(""); setNotes("");
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to submit proposal."); }
    finally { setBusy(false); }
  }
  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  if (user.role !== "instructor" && user.role !== "admin") return <main className="workspace"><section className="panel"><h1>Instructor access required</h1><Link className="text-link" href="/dashboard">Return to dashboard</Link></section></main>;
  return <main className="workspace"><div className="page-heading"><div><div className="eyebrow">Curriculum governance</div><h1>Propose content update</h1><p className="muted">Submit a concise change proposal for administrator review. Approval does not publish content automatically.</p></div><Link className="secondary-button" href="/dashboard">Dashboard</Link></div>
    <section className="panel"><form className="auth-form" onSubmit={submit}>
      <label>Curriculum module<select value={moduleId} onChange={e => setModuleId(e.target.value)} required>{modules.map(module => <option key={module.id} value={module.id}>{module.title}</option>)}</select></label>
      <label>Proposal title<input value={title} onChange={e => setTitle(e.target.value)} minLength={3} maxLength={180} required /></label>
      <label>Proposed version<input value={version} onChange={e => setVersion(e.target.value)} minLength={1} maxLength={40} required /></label>
      <label>Change notes<textarea value={notes} onChange={e => setNotes(e.target.value)} minLength={20} maxLength={6000} rows={8} required placeholder="Describe what should change, why it is needed, and how it was reviewed for accuracy and safety." /></label>
      <button className="primary-button" disabled={busy || loading || !moduleId}>{busy ? "Submitting…" : "Submit for review"}</button>
    </form></section>
    {error && <p className="form-error" role="alert">{error}</p>}{notice && <p className="note" role="status">{notice}</p>}
  </main>;
}
