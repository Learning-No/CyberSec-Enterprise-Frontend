"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";

export default function SettingsPage() {
  const { user } = useAuth();
  const [notice, setNotice] = useState("");
  function resetLocalWorkspace() {
    if (!window.confirm("Reset local EOSP progress, practice scores, bookmarks, assignments, review records, and private workspace notes on this browser? Your demo sign-in will remain active.")) return;
    localStorage.removeItem("eosp-standalone-workspace-v1");
    for (const key of Object.keys(localStorage)) if ((key.startsWith("eosp-workspace-") || key.startsWith("eosp-collection-"))) localStorage.removeItem(key);
    setNotice("Local learning data has been reset in this browser. Refresh the page to see the cleared totals.");
  }
  return <main className="workspace feature-workspace">
    <div className="breadcrumbs"><Link href="/dashboard">Workspace</Link><span>/</span><span>Settings</span></div>
    <div className="page-heading"><div><div className="eyebrow">ACCOUNT</div><h1>Settings</h1><p className="muted">Manage this browser-only EOSP preview and understand its local data behavior.</p></div><Link className="secondary-button" href="/dashboard">Back to overview</Link></div>
    <section className="panel">
      <div className="eyebrow">LOCAL PROFILE</div><h2>{user?.full_name ?? "Demo learner"}</h2>
      <div className="progress-list">
        <div className="progress-row"><div><strong>Email</strong><span className="muted">{user?.email}</span></div><span className="completion-pill">Local only</span></div>
        <div className="progress-row"><div><strong>Demo role</strong><span className="muted">{user?.role}</span></div><span className="completion-pill">Simulated</span></div>
        <div className="progress-row"><div><strong>Data location</strong><span className="muted">This browser&apos;s local storage</span></div><span className="completion-pill">On device</span></div>
      </div>
    </section>
    <section className="panel">
      <div className="eyebrow">LOCAL DATA CONTROLS</div><h2>Reset demo workspace</h2>
      <p className="muted">This removes local progress, assessment practice scores, saved sections, assignment examples, review records, and private notes. It does not affect GitHub repositories or any server because this preview is not connected to one.</p>
      <button className="secondary-button" type="button" onClick={resetLocalWorkspace}>Reset local learning data</button>
      {notice && <p className="note" role="status">{notice}</p>}
    </section>
    <section className="panel">
      <div className="eyebrow">SECURITY AND ACCESSIBILITY</div><h2>Preview limitations</h2>
      <ul className="objective-list"><li>Demo sign-in is not real authentication.</li><li>Demo roles and administration actions are simulated in this browser and are not security controls.</li><li>Practice quiz answers and scores are local and are not official assessment results.</li><li>Use only synthetic information; do not enter secrets, passwords, customer data, or personal records.</li><li>Keyboard navigation, visible focus, and system reduced-motion preferences are supported.</li></ul>
    </section>
  </main>;
}
