import lessonLibrary from "./lesson-library.json";

export type CurriculumLesson = {
  id: string;
  domain: "vapt" | "enterprise" | "red-team" | "ai-security";
  title: string;
  level: "foundation" | "intermediate";
  prerequisites: string[];
  estimatedMinutes: number;
  objectives: string[];
  summary: string;
  sections: { title: string; body: string }[];
  takeaways: string[];
  safeActivity: string;
  completionCriteria: string;
};

export const curriculumVersion = "0.2.0";
export const lessonIndexVersion = "0.4.0";

export const domains = [
  { id: "vapt", title: "VAPT", description: "Foundations of authorized security assessment and responsible reporting.", moduleIds: ["web-security-foundations","api-security-foundations","network-security-foundations","android-security-foundations","infrastructure-security-foundations"] },
  { id: "enterprise", title: "Enterprise Offensive Security", description: "Enterprise identity, operating systems, infrastructure, and cloud security from a controlled lab and defensive validation perspective.", moduleIds: ["windows-security","linux-security","identity-and-directory-services","internal-network-security","cloud-security"] },
  { id: "red-team", title: "Red Team Operations", description: "Governed adversary simulation, detection validation, exercise planning, and reporting.", moduleIds: ["adversary-simulation-planning","security-telemetry-and-detection","exercise-governance"] },
  { id: "ai-security", title: "AI & LLM Security", description: "Secure AI system design, risk assessment, evaluation, and responsible testing.", moduleIds: ["ai-security-foundations","llm-application-security","ai-agent-security"] }
] as const;

export const lessons = lessonLibrary.lessons as CurriculumLesson[];

export function getLesson(id: string) {
  return lessons.find((lesson) => lesson.id === id);
}
