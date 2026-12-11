import lessonLibrary from "./lesson-library.json";

export type CurriculumLesson = {
  id: string;
  domain: "vapt" | "advanced-penetration-testing" | "enterprise" | "red-team" | "ai-security";
  title: string;
  level: "foundation" | "intermediate" | "advanced";
  prerequisites: string[];
  estimatedMinutes: number;
  objectives: string[];
  summary: string;
  sections: { title: string; body: string }[];
  takeaways: string[];
  safeActivity: string;
  completionCriteria: string;
};

export const curriculumVersion = "0.3.0";
export const lessonIndexVersion = "0.6.0";

export const domains = [
  { id: "vapt", title: "VAPT", description: "A progressive pathway covering VAPT fundamentals, assessment methodology, and web, API, network, Android, and infrastructure security foundations.", moduleIds: ["vapt-fundamentals-and-methodology","web-security-foundations","api-security-foundations","network-security-foundations","android-security-foundations","infrastructure-security-foundations"] },
  { id: "advanced-penetration-testing", title: "Advanced Penetration Testing", description: "Specialized web, API, network, Android, and infrastructure penetration-testing curriculum, taught through authorized environments, safe validation, and professional reporting.", moduleIds: ["advanced-web-application-security-assessment","advanced-api-security-assessment","advanced-network-security-assessment","advanced-android-application-security-assessment","advanced-infrastructure-security-assessment"] },
  { id: "enterprise", title: "Enterprise Offensive Security", description: "Enterprise identity, operating systems, infrastructure, and cloud security from a controlled lab and defensive validation perspective.", moduleIds: ["windows-security","linux-security","identity-and-directory-services","internal-network-security","cloud-security"] },
  { id: "red-team", title: "Red Team Operations", description: "Governed adversary simulation, detection validation, exercise planning, and reporting.", moduleIds: ["adversary-simulation-planning","security-telemetry-and-detection","exercise-governance"] },
  { id: "ai-security", title: "AI & LLM Security", description: "Secure AI system design, risk assessment, evaluation, and responsible testing.", moduleIds: ["ai-security-foundations","llm-application-security","ai-agent-security"] }
] as const;

export const lessons = lessonLibrary.lessons as CurriculumLesson[];

export function getLesson(id: string) {
  return lessons.find((lesson) => lesson.id === id);
}
