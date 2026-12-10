"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/auth-provider";

type Item = { title: string; description: string; status?: string; detail?: string };
type Props = { eyebrow: string; title: string; description: string; items: Item[]; notice?: string };

export function WorkspacePage({ eyebrow, title, description, items, notice }: Props) {
  const { user, token } = useAuth();
  const storageKey = `eosp-workspace-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-v1`;
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [reviewed, setReviewed] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}") as { reviewed?: Record<string, boolean>; notes?: Record<string, string> };
      setReviewed(saved.reviewed ?? {});
      setNotes(saved.notes ?? {});
    } catch {
      setReviewed({});
      setNotes({});
    }
  }, [storageKey]);

  const visibleItems = useMemo(() => items.filter(item => `${item.title} ${item.description} ${item.detail ?? ""}`.toLowerCase().includes(query.toLowerCase())), [items, query]);
  function persist(nextReviewed: Record<string, boolean>, nextNotes: Record<string, string>) {
    localStorage.setItem(storageKey, JSON.stringify({ reviewed: nextReviewed, notes: nextNotes }));
  }
  function toggleReviewed(itemTitle: string) {
    const next = { ...reviewed, [itemTitle]: !reviewed[itemTitle] };
    setReviewed(next); persist(next, notes);
    setMessage(next[itemTitle] ? `Marked "${itemTitle}" as reviewed on this device.` : `Removed the review mark for "${itemTitle}".`);
  }
  function saveNote(itemTitle: string) {
    persist(reviewed, notes);
    setMessage(`Private note saved for "${itemTitle}" in this browser.`);
  }

  if (!user || !token) return <main className="workspace"><section className="panel"><div className="eyebrow">EOSP workspace</div><h1>Sign in required</h1><p className="muted">Open the local demo workspace to use this area.</p><Link className="primary-button" href="/login">Open workspace</Link></section></main>;
  const reviewedCount = items.filter(item => reviewed[item.title]).length;

  return <main className="workspace feature-workspace">
    <div className="breadcrumbs"><Link href="/dashboard">Workspace</Link><span>/</span><span>{title}</span></div>
    <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p className="muted">{description}</p></div><Link className="secondary-button" href="/dashboard">Back to overview</Link></div>
    {notice && <div className="note" role="status">{notice}</div>}
    <div className="workspace-toolbar">
      <label className="workspace-search">Search this area<input value={query} onChange={event => setQuery(event.target.value)} placeholder={`Search ${title.toLowerCase()}…`} /></label>
      <span className="muted">{reviewedCount} of {items.length} reviewed</span>
    </div>
    {message && <p className="note" role="status">{message}</p>}
    <section className="feature-card-grid">
      {visibleItems.map((item, index) => {
        const isOpen = expanded === item.title;
        return <article className="module-card feature-card" key={item.title}>
          <div className="feature-card-top"><span className="feature-index">{String(index + 1).padStart(2,"0")}</span><span className={reviewed[item.title] ? "completion-pill done" : "completion-pill"}>{reviewed[item.title] ? "Reviewed" : item.status ?? "Available"}</span></div>
          <h2>{item.title}</h2><p>{item.description}</p>{item.detail && <small className="muted">{item.detail}</small>}
          <div className="workspace-card-actions">
            <button className="text-link" type="button" aria-expanded={isOpen} onClick={() => setExpanded(isOpen ? null : item.title)}>{isOpen ? "Close details" : "Open details"}</button>
            <button className="secondary-button" type="button" onClick={() => toggleReviewed(item.title)}>{reviewed[item.title] ? "Undo review" : "Mark reviewed"}</button>
          </div>
          {isOpen && <div className="workspace-item-detail">
            <p className="muted">{item.detail ?? "Use this area to review the topic, record what you learned, and identify a responsible next step."}</p>
            <label>Private learning note<textarea rows={3} maxLength={2000} value={notes[item.title] ?? ""} onChange={event => setNotes(current => ({ ...current, [item.title]: event.target.value }))} placeholder="Write a short note for your own reference…" /></label>
            <button className="primary-button" type="button" onClick={() => saveNote(item.title)}>Save private note</button>
          </div>}
        </article>;
      })}
    </section>
    {visibleItems.length === 0 && <section className="panel"><p className="muted">No items match that search.</p></section>}
    <p className="auth-footnote">This is a standalone local demo. Review marks and notes are stored only in this browser and are not shared or synchronized. Practical exercises must remain within explicitly authorized environments.</p>
  </main>;
}
