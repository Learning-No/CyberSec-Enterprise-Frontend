"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { addBookmark, completeModule, getAssessment, getModule, submitAssessment } from "@/lib/api";
import type { Assessment, AssessmentResult, ModuleDetail } from "@/lib/types";
import { getLesson } from "@/content/curriculum";
import { LessonMarkdown } from "@/components/lesson-markdown";

export default function ModuleLearningPage({ moduleId }: { moduleId: string }) {
  const lesson = getLesson(moduleId);
  const { user, token } = useAuth();
  const [moduleData, setModuleData] = useState<ModuleDetail | null>(null);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [completed, setCompleted] = useState(false);
  const [progressUnavailable, setProgressUnavailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [bookmarking, setBookmarking] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token || !lesson) return;
    let active = true;
    getModule(token, moduleId).then(data => { if (active) { setModuleData(data); setCompleted(data.is_completed); } })
      .catch(() => { if (active) setProgressUnavailable(true); });
    getAssessment(token, moduleId).then(data => { if (active) setAssessment(data); })
      .catch(() => { if (active) setAssessment(null); });
    return () => { active = false; };
  }, [token, moduleId, lesson]);

  async function markComplete() {
    if (!token) return;
    setBusy(true); setError(""); setNotice("");
    try {
      await completeModule(token, moduleId);
      setCompleted(true);
      setNotice("Lesson completion saved in this browser's local demo workspace.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save progress.");
    } finally { setBusy(false); }
  }

  async function saveBookmark(sectionTitle: string) {
    if (!token) return;
    setBookmarking(sectionTitle); setNotice(""); setError("");
    try {
      await addBookmark(token, moduleId, sectionTitle);
      setNotice("Section saved to your bookmarks.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save bookmark.");
    } finally { setBookmarking(""); }
  }

  async function handleAssessment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token || !assessment) return;
    setBusy(true); setError(""); setResult(null);
    try {
      const scored = await submitAssessment(token, moduleId, answers);
      setResult(scored);
      if (scored.passed) setCompleted(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to submit assessment.");
    } finally { setBusy(false); }
  }

  if (!user || !token) return <main className="workspace"><section className="panel"><h1>Sign in required</h1><Link className="primary-button" href="/login">Sign in</Link></section></main>;
  if (!lesson) return <main className="workspace"><section className="panel"><h1>Lesson not found</h1><p className="muted">This lesson is not included in the current published curriculum.</p><Link className="text-link" href="/modules">Back to curriculum</Link></section></main>;

  const displayLesson = moduleData ?? lesson;
  const domainTitle = ({vapt:"VAPT","advanced-penetration-testing":"Advanced Penetration Testing",enterprise:"Enterprise Offensive Security","red-team":"Red Team Operations","ai-security":"AI & LLM Security"} as const)[displayLesson.domain];

  return <main className="workspace lesson-reader">
    <div className="breadcrumbs"><Link href="/modules">Curriculum</Link><span>/</span><span>{domainTitle}</span><span>/</span><span>{lesson.title}</span></div>
    <div className="page-heading"><div><div className="eyebrow">{domainTitle} · {displayLesson.level} · {lesson.estimatedMinutes} min · Curriculum v0.3.0</div><h1>{displayLesson.title}</h1><p className="muted">{displayLesson.summary}</p></div><span className={completed ? "completion-pill done" : "completion-pill"}>{completed ? "Completed" : "Not completed"}</span></div>
    {progressUnavailable && <p className="note">The lesson service could not load. The bundled local lesson is being shown instead.</p>}
    <section className="panel lesson-objectives"><div className="eyebrow">WHAT YOU WILL LEARN · {lesson.estimatedMinutes} MINUTES</div><h2>Learning objectives</h2>{lesson.prerequisites.length > 0 && <p className="muted">Prerequisites: {lesson.prerequisites.join(", ")}</p>}<ul className="objective-list">{displayLesson.objectives.map(item => <li key={item}>{item}</li>)}</ul></section>
    {displayLesson.sections.map((section,index) => <section className="lesson-section" key={section.title}>
      <div className="section-number">{String(index+1).padStart(2,"0")}</div>
      <div className="lesson-section-content"><div className="section-heading"><h2>{section.title}</h2><button className="secondary-button" disabled={bookmarking===section.title} onClick={()=>saveBookmark(section.title)}>{bookmarking===section.title?"Saving…":"Save section"}</button></div><LessonMarkdown markdown={section.body}/></div>
    </section>)}
    <section className="panel">
      <div className="eyebrow">REVIEW</div><h2>Key takeaways</h2><ul className="objective-list">{displayLesson.takeaways.map(item=><li key={item}>{item}</li>)}</ul>
    </section>
    <section className="panel lesson-activity">
      <div className="eyebrow">SAFE LEARNING ACTIVITY</div><h2>Apply the concepts responsibly</h2><LessonMarkdown markdown={lesson.safeActivity}/>
      <div className="lesson-callout"><strong>Completion criteria</strong><LessonMarkdown markdown={lesson.completionCriteria}/></div>
      <button className="primary-button button-link" onClick={markComplete} disabled={busy||completed}>{busy?"Saving…":completed?"Lesson completed":"Mark lesson complete"}</button>
    </section>
    {assessment && <section className="panel assessment-panel">
      <div className="eyebrow">LOCAL PRACTICE CHECK · PASS MARK {assessment.pass_mark}%</div><h2>{assessment.title}</h2>
      <p className="muted">Choose one answer for each question. This local practice check is scored in your browser and is not an official or secure assessment.</p>
      <form className="assessment-form" onSubmit={handleAssessment}>
        {assessment.questions.map((question,index)=><fieldset key={question.id}><legend>{index+1}. {question.prompt}</legend>
          {question.choices.map(choice=><label className="choice" key={choice}><input type="radio" name={question.id} value={choice} checked={answers[question.id]===choice} onChange={()=>setAnswers(current=>({...current,[question.id]:choice}))} required/>{choice}</label>)}
        </fieldset>)}
        <button className="primary-button" type="submit" disabled={busy||Object.keys(answers).length!==assessment.questions.length}>{busy?"Submitting…":"Submit knowledge check"}</button>
      </form>
      {result&&<div className={result.passed?"assessment-result success":"assessment-result"}><h3>{result.passed?"Assessment passed":"Review the lesson and try again"}</h3><p>Your score: <strong>{result.score}%</strong> ({result.correct_answers}/{result.total_questions})</p>{result.feedback.map(item=><p className="muted" key={item.question_id}>{item.question_id.toUpperCase()}: {item.explanation}</p>)}</div>}
    </section>}
    {!assessment&&<p className="note">The bundled practice check is not available for this module. You can still study the lesson content.</p>}
    {error&&<p className="form-error" role="alert">{error}</p>}
    {notice&&<p className="note" role="status">{notice}</p>}
    <div className="page-footer"><Link className="text-link" href="/modules">← All modules</Link><Link className="text-link" href="/progress">View my progress →</Link></div>
  </main>;
}
