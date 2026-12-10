import Link from "next/link";

export default function NotFound() {
  return <main className="workspace">
    <section className="panel route-state">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>This page does not exist.</h1>
      <p className="muted">The address may be incorrect, or the page may have moved.</p>
      <div className="dashboard-actions">
        <Link className="primary-button" href="/dashboard">Go to dashboard</Link>
        <Link className="secondary-button" href="/">Visit public homepage</Link>
      </div>
    </section>
  </main>;
}
