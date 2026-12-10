"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { getAdminOverview, getAdminUsers, getAuditLogs, getContentReleases, reviewContentRelease, updateAdminUserRole, updateAdminUserStatus } from "@/lib/api";
import type { AdminOverview, AdminUser, AuditLog, ContentRelease } from "@/lib/types";

export default function AdminPage() {
  const { user, token } = useAuth();
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [releases, setReleases] = useState<ContentRelease[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!token) return;
    const [summary, accounts, pending, audit] = await Promise.all([
      getAdminOverview(token), getAdminUsers(token), getContentReleases(token), getAuditLogs(token)
    ]);
    setOverview(summary); setUsers(accounts); setReleases(pending); setLogs(audit);
  }, [token]);

  useEffect(() => {
    if (!token || user?.role !== "admin") { setLoading(false); return; }
    refresh().catch(e => setError(e instanceof Error ? e.message : "Unable to load administration data.")).finally(() => setLoading(false));
  }, [token, user?.role, refresh]);

  async function changeRole(account: AdminUser, role: AdminUser["role"]) {
    if (!token || account.id === user?.id) return;
    setBusy(account.id); setError(""); setNotice("");
    try { const updated = await updateAdminUserRole(token, account.id, role); setUsers(current => current.map(item => item.id === account.id ? updated : item)); await refresh(); setNotice("Account role updated and recorded in the audit log."); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to update account role."); }
    finally { setBusy(""); }
  }

  async function toggleStatus(account: AdminUser) {
    if (!token || account.id === user?.id) return;
    setBusy(account.id); setError(""); setNotice("");
    try { const updated = await updateAdminUserStatus(token, account.id, !account.is_active); setUsers(current => current.map(item => item.id === account.id ? updated : item)); await refresh(); setNotice("Account status updated and recorded in the audit log."); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to update account status."); }
    finally { setBusy(""); }
  }

  async function decideRelease(release: ContentRelease, decision: "approved" | "changes_requested" | "rejected") {
    if (!token) return;
    const note = (feedback[release.id] ?? "").trim();
    if (note.length < 5) { setError("Enter at least five characters of reviewer notes before deciding."); return; }
    setBusy(release.id); setError(""); setNotice("");
    try { await reviewContentRelease(token, release.id, decision, note); await refresh(); setNotice("Content proposal reviewed. The decision is recorded in the audit log."); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to review content proposal."); }
    finally { setBusy(""); }
  }

  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  if (user.role !== "admin") return <main className="workspace"><section className="panel"><h1>Administrator access required</h1><p className="muted">This workspace is restricted to administrator accounts.</p><Link className="text-link" href="/dashboard">Return to dashboard</Link></section></main>;

  return <main className="workspace admin-workspace">
    <div className="page-heading"><div><div className="eyebrow">EOSP platform operations</div><h1>Administration</h1><p className="muted">Manage account access, review proposed curriculum changes, and inspect platform audit events.</p></div><Link className="secondary-button" href="/dashboard">Learner dashboard</Link></div>
    {error && <p className="form-error" role="alert">{error}</p>}{notice && <p className="note" role="status">{notice}</p>}
    {loading && <p className="muted">Loading platform data…</p>}
    {overview && <section className="admin-metrics" aria-label="Platform overview">
      <article className="stat-card"><span className="muted">Total accounts</span><strong>{overview.total_users}</strong><small>{overview.active_users} active</small></article>
      <article className="stat-card"><span className="muted">Learners</span><strong>{overview.learner_count}</strong></article>
      <article className="stat-card"><span className="muted">Instructors</span><strong>{overview.instructor_count}</strong></article>
      <article className="stat-card"><span className="muted">Administrators</span><strong>{overview.admin_count}</strong></article>
      <article className="stat-card"><span className="muted">Content awaiting review</span><strong>{overview.pending_content_reviews}</strong></article>
      <article className="stat-card"><span className="muted">Assignments awaiting review</span><strong>{overview.pending_assignment_reviews}</strong></article>
    </section>}

    <section className="panel admin-panel"><div className="section-heading"><div><div className="eyebrow">Identity and access</div><h2>Account management</h2></div><span className="completion-pill">{users.length} loaded</span></div>
      <p className="muted">Change roles only when the account owner has been verified. Deactivated accounts cannot sign in.</p>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Account</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        {users.map(account => <tr key={account.id}><td><strong>{account.full_name}</strong><span>{account.email}</span><small>{account.id}</small></td>
          <td><select aria-label={`Role for ${account.email}`} value={account.role} disabled={busy === account.id || account.id === user.id} onChange={e => changeRole(account, e.target.value as AdminUser["role"])}><option value="learner">Learner</option><option value="instructor">Instructor</option><option value="admin">Admin</option></select></td>
          <td><span className={account.is_active ? "completion-pill done" : "completion-pill"}>{account.is_active ? "Active" : "Inactive"}</span></td>
          <td><button className="secondary-button compact-button" disabled={busy === account.id || account.id === user.id} onClick={() => toggleStatus(account)}>{busy === account.id ? "Saving…" : account.is_active ? "Deactivate" : "Activate"}</button></td>
        </tr>)}
      </tbody></table></div>
      <p className="auth-footnote">Your own administrator role and account status are protected from changes in this interface. Role and status updates create audit events.</p>
    </section>

    <section className="panel admin-panel"><div className="section-heading"><div><div className="eyebrow">Curriculum governance</div><h2>Content approval queue</h2></div><span className="completion-pill">{releases.length} pending</span></div>
      {releases.length === 0 && <p className="muted">No content proposals are waiting for review.</p>}
      {releases.map(release => <article className="release-card" key={release.id}>
        <div className="section-heading"><div><h3>{release.title}</h3><p className="muted">{release.module_id} · Version {release.version}</p></div><span className="completion-pill">{release.status}</span></div>
        <p>{release.change_notes}</p><small className="muted">Submitted {new Date(release.created_at).toLocaleString()} · Request {release.id}</small>
        <label className="review-label">Reviewer notes<textarea rows={3} minLength={5} maxLength={3000} value={feedback[release.id] ?? ""} onChange={e => setFeedback(current => ({ ...current, [release.id]: e.target.value }))} placeholder="Explain the decision and any required changes…" /></label>
        <div className="dashboard-actions"><button className="primary-button" disabled={busy === release.id} onClick={() => decideRelease(release, "approved")}>Approve</button><button className="secondary-button" disabled={busy === release.id} onClick={() => decideRelease(release, "changes_requested")}>Request changes</button><button className="secondary-button" disabled={busy === release.id} onClick={() => decideRelease(release, "rejected")}>Reject</button></div>
      </article>)}
      <p className="auth-footnote">Approval records a governance decision; it does not automatically publish or deploy content. A coordinated content and backend release is still required.</p>
    </section>

    <section className="panel admin-panel"><div className="section-heading"><div><div className="eyebrow">Accountability</div><h2>Recent audit events</h2></div><span className="completion-pill">{logs.length} events</span></div>
      {logs.length === 0 && <p className="muted">No audit events recorded yet.</p>}
      <div className="progress-list">{logs.map(log => <article className="progress-row audit-row" key={log.id}><div><strong>{log.action.replaceAll(".", " ")}</strong><span className="muted">{log.target_type} · {log.target_id}</span><span className="muted">Actor: {log.actor_id ?? "System"} · {new Date(log.created_at).toLocaleString()}</span><code>{JSON.stringify(log.details)}</code></div></article>)}</div>
    </section>
  </main>;
}
