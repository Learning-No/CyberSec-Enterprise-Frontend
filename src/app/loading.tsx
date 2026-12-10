export default function Loading() {
  return <main className="workspace" aria-busy="true" aria-live="polite">
    <section className="panel route-state">
      <span className="eyebrow">EOSP WORKSPACE</span>
      <div className="loading-indicator" aria-hidden="true"><span /></div>
      <h1>Loading your workspace</h1>
      <p className="muted">Please wait while this page is prepared.</p>
    </section>
  </main>;
}
