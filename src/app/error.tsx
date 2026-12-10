"use client";

import { useEffect } from "react";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Keep runtime details out of the learner-facing interface.
  }, []);

  return <main className="workspace">
    <section className="panel route-state" role="alert">
      <span className="eyebrow">UNEXPECTED ERROR</span>
      <h1>This page could not be loaded.</h1>
      <p className="muted">Your work has not been intentionally changed. Try loading this page again. If the problem continues, return to your dashboard.</p>
      <div className="dashboard-actions">
        <button className="primary-button" onClick={() => reset()}>Try again</button>
        <a className="secondary-button" href="/dashboard">Go to dashboard</a>
      </div>
    </section>
  </main>;
}
