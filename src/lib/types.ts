export type ModuleSummary = {
  id: string;
  domain: "vapt" | "enterprise" | "red-team" | "ai-security";
  title: string;
  level: string;
  objectives: string[];
  is_completed: boolean;
  assessment_score: number | null;
};

export type ModuleDetail = ModuleSummary & {
  summary: string;
  sections: { title: string; body: string }[];
  takeaways: string[];
};

export type ProgressSummary = {
  total_modules: number;
  completed_modules: number;
  completion_percent: number;
  items: { module_id: string; is_completed: boolean; assessment_score: number | null; completed_at: string | null }[];
};

export type Assessment = {
  module_id: string;
  title: string;
  pass_mark: number;
  questions: { id: string; prompt: string; choices: string[] }[];
};

export type AssessmentResult = {
  module_id: string;
  score: number;
  passed: boolean;
  pass_mark: number;
  correct_answers: number;
  total_questions: number;
  feedback: { question_id: string; explanation: string }[];
};
