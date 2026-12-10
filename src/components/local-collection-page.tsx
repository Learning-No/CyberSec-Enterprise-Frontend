"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/auth-provider";

type Entry = { id: string; title: string; body: string; createdAt: string; updatedAt: string };
type Props = { eyebrow: string; title: string; description: string; storageKey: string; formTitle: string; formBody: string; placeholder: string; privacyNote: string };

export function LocalCollectionPage({ eyebrow, title, description, storageKey, formTitle, formBody, placeholder, privacyNote }: Props) {
  const { user, token } = useAuth();
  const key = `eosp-collection-${storageKey}-v1`;
  const [items, setItems] = useState<Entry[]>([]);
  const [query, setQuery] = useState("");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(key) || "[]") as Entry[]); }
    catch { setItems([]); }
  }, [key]);

  const visible = useMemo(() => items.filter(item => `${item.title} ${item.body}`.toLowerCase().includes(query.toLowerCase())), [items, query]);
  function persist(next: Entry[]) { setItems(next); localStorage.setItem(key, JSON.stringify(next)); }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draftTitle.trim().length < 3 || draftBody.trim().length < 10) return;
    const time = new Date().toISOString();
    if (editing) {
      persist(items.map(item => item.id === editing ? { ...item, title: draftTitle.trim(), body: draftBody.trim(), updatedAt: time } : item));
      setNotice("Your local entry was updated.");
    } else {
      persist([{ id: `entry-${Date.now()}`, title: draftTitle.trim(), body: draftBody.trim(), createdAt: time, updatedAt: time }, ...items]);
      setNotice("Your local entry was saved.");
    }
    setDraftTitle(""); setDraftBody(""); setEditing(null);
  }
  function edit(item: Entry) { setEditing(item.id); setDraftTitle(item.title); setDraftBody(item.body); setNotice(""); }
  function remove(item: Entry) {
    if (!window.confirm(`Delete "${item.title}" from this browser?`)) return;
    persist(items.filter(entry => entry.id !== item.id));
    if (editing === item.id) { setEditing(null); setDraftTitle(""); setDraftBody(""); }
    setNotice("The local entry was deleted.");
  }

  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Open local workspace</Link></section></main>;
  return <main className="workspace feature-workspace">
    <div className="breadcrumbs"><Link href="/dashboard">Workspace</Link><span>/</span><span>{title}</span></div>
    <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p className="muted">{description}</p></div><Link className="secondary-button" href="/dashboard">Back to overview</Link></div>
    <p className="note">{privacyNote}</p>
    <section className="panel local-entry-form"><div className="eyebrow">{editing ? "EDIT ENTRY" : "CREATE ENTRY"}</div><h2>{editing ? "Update your entry" : formTitle}</h2>
      <form className="auth-form" onSubmit={submit}>
        <label>Title<input value={draftTitle} onChange={event => setDraftTitle(event.target.value)} minLength={3} maxLength={140} required placeholder="Enter a clear title" /></label>
        <label>{formBody}<textarea value={draftBody} onChange={event => setDraftBody(event.target.value)} minLength={10} maxLength={6000} rows={6} required placeholder={placeholder}/></label>
        <div className="workspace-card-actions"><button className="primary-button" type="submit">{editing ? "Save changes" : "Save entry locally"}</button>{editing && <button className="secondary-button" type="button" onClick={()=>{setEditing(null);setDraftTitle("");setDraftBody("");}}>Cancel edit</button>}</div>
      </form>
    </section>
    {notice && <p className="note" role="status">{notice}</p>}
    <div className="workspace-toolbar"><label className="workspace-search">Search saved entries<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search your entries…"/></label><span className="muted">{items.length} saved entries</span></div>
    {visible.length===0 ? <section className="panel"><h2>{items.length===0?"No entries yet":"No matching entries"}</h2><p className="muted">{items.length===0?"Create your first entry using the form above.":"Try a different search phrase."}</p></section> :
      <section className="local-entry-list">{visible.map(item=><article className="panel local-entry-card" key={item.id}><div className="section-heading"><h2>{item.title}</h2><span className="completion-pill">Local</span></div><p className="muted">Updated {new Date(item.updatedAt).toLocaleString()}</p><p className="local-entry-body">{item.body}</p><div className="workspace-card-actions"><button className="secondary-button" type="button" onClick={()=>edit(item)}>Edit</button><button className="secondary-button" type="button" onClick={()=>remove(item)}>Delete</button></div></article>)}</section>}
    <p className="auth-footnote">Entries are private to this browser profile. They are not published, shared, or synchronized. Avoid including credentials, secrets, personal records, or confidential information.</p>
  </main>;
}
