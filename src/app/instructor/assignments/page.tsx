"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getInstructorAssignments, reviewAssignment } from "@/lib/api";
import { useAuth } from "@/components/auth-provider";
import type { AssignmentSubmission } from "@/lib/types";

export default function InstructorAssignmentsPage() {
  const { user, token } = useAuth();
  const [items, setItems] = useState<AssignmentSubmission[]>([]);
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [statusChoice, setStatusChoice] = useState<Record<string, "reviewed" | "revision_requested">>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  useEffect(() => {
    if (!token || (user?.role !== "instructor" && user?.role !== "admin")) { setLoading(false); return; }
    getInstructorAssignments(token).then(setItems).catch(e => setError(e instanceof Error ? e.message : "Unable to load review queue.")).finally(() => setLoading(false));
  }, [token, user?.role]);
  async function save(item: AssignmentSubmission) {
    if (!token) return;
    setBusyId(item.id); setError("");
    try {
      const updated = await reviewAssignment(token, item.id, { status: statusChoice[item.id] ?? "reviewed", feedback: feedback[item.id] ?? "" });
      setItems(current => current.map(row => row.id === item.id ? updated : row));
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save feedback."); }
    finally { setBusyId(""); }
  }
  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  if (user.role !== "instructor" && user.role !== "admin") return <main className="workspace"><section className="panel"><h1>Instructor access required</h1><p className="muted">Your account does not have permission to review assignments.</p><Link className="text-link" href="/dashboard">Return to dashboard</Link></section></main>;
  return <main className="workspace"><div className="page-heading"><div><div className="eyebrow">Instructor workspace</div><h1>Assignment review</h1><p className="muted">Review learner work and provide actionable, respectful feedback.</p></div></div>
    {loading && <p className="muted">Loading submissions…</p>}{error && <p className="form-error" role="alert">{error}</p>}
    {!loading && items.length === 0 && <section className="panel"><p className="muted">The review queue is empty.</p></section>}
    {items.map(item => <section className="panel" key={item.id}><div className="section-heading"><div><div className="eyebrow">{item.module_id}</div><h2>{item.title}</h2></div><span className="completion-pill">{item.status}</span></div><p className="muted">Learner: {item.user_id} · Submitted {new Date(item.created_at).toLocaleString()}</p><p className="assignment-response">{item.response_text}</p>
      <label className="review-label">Feedback<textarea rows={4} minLength={5} maxLength={5000} value={feedback[item.id] ?? item.feedback ?? ""} onChange={e => setFeedback(current => ({ ...current, [item.id]: e.target.value }))} placeholder="Provide specific feedback and next steps…" /></label>
      <label className="review-label">Decision<select value={statusChoice[item.id] ?? (item.status === "revision_requested" ? "revision_requested" : "reviewed")} onChange={e => setStatusChoice(current => ({ ...current, [item.id]: e.target.value as "reviewed" | "revision_requested" }))}><option value="reviewed">Reviewed</option><option value="revision_requested">Revision requested</option></select></label>
      <button className="primary-button" disabled={busyId === item.id || (feedback[item.id] ?? item.feedback ?? "").trim().length < 5} onClick={() => save(item)}>{busyId === item.id ? "Saving…" : "Save review"}</button>
    </section>)}
  </main>;
}
