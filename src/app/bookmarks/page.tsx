"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { deleteBookmark, getBookmarks } from "@/lib/api";
import type { Bookmark } from "@/lib/types";

export default function BookmarksPage() {
  const { user, token } = useAuth();
  const [items, setItems] = useState<Bookmark[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  useEffect(() => {
    if (!token) { setLoading(false); return; }
    getBookmarks(token).then(setItems).catch(e => setError(e instanceof Error ? e.message : "Unable to load bookmarks.")).finally(() => setLoading(false));
  }, [token]);
  async function remove(id: string) {
    if (!token) return;
    setBusyId(id); setError("");
    try { await deleteBookmark(token, id); setItems(current => current.filter(item => item.id !== id)); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to remove bookmark."); }
    finally { setBusyId(""); }
  }
  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  return <main className="workspace">
    <div className="page-heading"><div><div className="eyebrow">Personal learning library</div><h1>Saved lessons</h1><p className="muted">Keep important lesson sections close at hand.</p></div><Link className="secondary-button" href="/modules">Browse modules</Link></div>
    {loading && <p className="muted">Loading saved lessons…</p>}
    {error && <p className="form-error" role="alert">{error}</p>}
    {!loading && items.length === 0 && <section className="panel"><h2>No saved lessons yet</h2><p className="muted">Open a module and save a section to add it here.</p></section>}
    <div className="module-grid">{items.map(item => <article className="module-card" key={item.id}>
      <div className="eyebrow">{item.module_id.replaceAll("-", " ")}</div><h2>{item.section_title}</h2>
      <div className="dashboard-actions"><Link className="text-link" href={`/modules/${item.module_id}`}>Open lesson →</Link><button className="secondary-button" disabled={busyId === item.id} onClick={() => remove(item.id)}>{busyId === item.id ? "Removing…" : "Remove"}</button></div>
    </article>)}</div>
  </main>;
}
