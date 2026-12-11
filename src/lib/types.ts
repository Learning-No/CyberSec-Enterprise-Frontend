export type ModuleSummary = {
  id: string;
  domain: "vapt" | "advanced-penetration-testing" | "enterprise" | "red-team" | "ai-security";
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

export type Bookmark = { id: string; module_id: string; section_title: string; created_at: string };
export type AssignmentSubmission = {
  id: string; user_id: string; module_id: string; title: string; response_text: string;
  status: "submitted" | "reviewed" | "revision_requested"; feedback: string | null;
  reviewed_by: string | null; created_at: string; reviewed_at: string | null;
};
export type LearningHistoryItem = {
  module_id: string; is_completed: boolean; assessment_score: number | null;
  updated_at: string; completed_at: string | null;
};

export type AdminUser = { id: string; email: string; full_name: string; role: "learner" | "instructor" | "admin"; is_active: boolean };
export type AdminOverview = { total_users: number; active_users: number; learner_count: number; instructor_count: number; admin_count: number; pending_content_reviews: number; pending_assignment_reviews: number };
export type ContentRelease = { id: string; module_id: string; title: string; version: string; change_notes: string; status: "pending" | "approved" | "changes_requested" | "rejected"; submitted_by: string; reviewed_by: string | null; reviewer_notes: string | null; created_at: string; reviewed_at: string | null };
export type AuditLog = { id: string; actor_id: string | null; action: string; target_type: string; target_id: string; details: Record<string, unknown>; created_at: string };
