"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { addBookmark, completeModule, getAssessment, getModule, submitAssessment } from "@/lib/api";
import type { Assessment, AssessmentResult, ModuleDetail } from "@/lib/types";

export default function ModuleLearningPage() {
  const params = useParams<{ moduleId: string }>();
  const moduleId = params.moduleId;
  const { user, token } = useAuth();
  const [module, setModule] = useState<ModuleDetail | null>(null);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [bookmarking, setBookmarking] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    let active = true;
    Promise.all([
      getModule(token, moduleId),
      getAssessment(token, moduleId).catch(() => null),
    ]).then(([moduleData, assessmentData]) => {
      if (!active) return;
      setModule(moduleData);
      setAssessment(assessmentData);
    }).catch(reason => { if (active) setError(reason instanceof Error ? reason.message : "Unable to load this module."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [token, moduleId]);

  async function markComplete() {
    if (!token) return;
    setBusy(true); setError("");
    try { await completeModule(token, moduleId); const refreshed = await getModule(token, moduleId); setModule(refreshed); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to save progress."); }
    finally { setBusy(false); }
  }

  async function saveBookmark(sectionTitle: string) {
    if (!token) return;
    setBookmarking(sectionTitle); setNotice(""); setError("");
    try { await addBookmark(token, moduleId, sectionTitle); setNotice("Section saved to your bookmarks."); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to save bookmark."); }
    finally { setBookmarking(""); }
  }

  async function handleAssessment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token || !assessment) return;
    setBusy(true); setError(""); setResult(null);
    try {
      const scored = await submitAssessment(token, moduleId, answers);
      setResult(scored);
      if (scored.passed) setModule(await getModule(token, moduleId));
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to submit assessment."); }
    finally { setBusy(false); }
  }

  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  if (loading) return <main className="workspace"><p className="muted">Loading lesson…</p></main>;
  if (error && !module) return <main className="workspace"><p className="form-error">{error}</p><Link className="text-link" href="/modules">Back to modules</Link></main>;
  if (!module) return null;

  return <main className="workspace">
    <div className="breadcrumbs"><Link href="/modules">Modules</Link><span>/</span><span>{module.title}</span></div>
    <div className="page-heading"><div><div className="eyebrow">{module.domain.replace("-", " ")} · {module.level}</div><h1>{module.title}</h1><p className="muted">{module.summary}</p></div><span className={module.is_completed ? "completion-pill done" : "completion-pill"}>{module.is_completed ? "Completed" : "In progress"}</span></div>
    <section className="panel">
      <h2>Learning objectives</h2><ul className="objective-list">{module.objectives.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    {module.sections.map((section, index) => <section className="lesson-section" key={section.title}>
      <div className="section-number">{String(index + 1).padStart(2, "0")}</div><div><div className="section-heading"><h2>{section.title}</h2><button className="secondary-button" disabled={bookmarking === section.title} onClick={() => saveBookmark(section.title)}>{bookmarking === section.title ? "Saving…" : "Save section"}</button></div><p>{section.body}</p></div>
    </section>)}
    <section className="panel">
      <h2>Key takeaways</h2><ul className="objective-list">{module.takeaways.map(item => <li key={item}>{item}</li>)}</ul>
      <button className="primary-button button-link" onClick={markComplete} disabled={busy || module.is_completed}>{busy ? "Saving…" : module.is_completed ? "Module completed" : "Mark lesson complete"}</button>
    </section>
    {assessment && <section className="panel assessment-panel">
      <div className="eyebrow">Knowledge check · Pass mark {assessment.pass_mark}%</div><h2>{assessment.title}</h2>
      <form className="assessment-form" onSubmit={handleAssessment}>
        {assessment.questions.map((question, index) => <fieldset key={question.id}>
          <legend>{index + 1}. {question.prompt}</legend>
          {question.choices.map(choice => <label className="choice" key={choice}><input type="radio" name={question.id} value={choice} checked={answers[question.id] === choice} onChange={() => setAnswers(current => ({ ...current, [question.id]: choice }))} required />{choice}</label>)}
        </fieldset>)}
        <button className="primary-button" type="submit" disabled={busy || Object.keys(answers).length !== assessment.questions.length}>{busy ? "Submitting…" : "Submit knowledge check"}</button>
      </form>
      {result && <div className={result.passed ? "assessment-result success" : "assessment-result"}><h3>{result.passed ? "Assessment passed" : "Keep learning and try again"}</h3><p>Your score: <strong>{result.score}%</strong> ({result.correct_answers}/{result.total_questions})</p>{result.feedback.map(item => <p className="muted" key={item.question_id}>{item.question_id.toUpperCase()}: {item.explanation}</p>)}</div>}
    </section>}
    {!assessment && <p className="note">A knowledge check for this module is being prepared. You can still complete the lesson and track your progress.</p>}
    {error && <p className="form-error" role="alert">{error}</p>}
    {notice && <p className="note" role="status">{notice}</p>}
    <div className="page-footer"><Link className="text-link" href="/modules">← Back to all modules</Link><Link className="text-link" href="/progress">View my progress →</Link></div>
  </main>;
}
