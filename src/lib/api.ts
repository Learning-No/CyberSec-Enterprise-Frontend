import type { Assessment, AssessmentResult, ModuleDetail, ModuleSummary, ProgressSummary, AssignmentSubmission, Bookmark, LearningHistoryItem, AdminUser, AdminOverview, ContentRelease, AuditLog } from "./types";

const configuredApiBase = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
const API_BASE = configuredApiBase
  ? configuredApiBase.replace(/\/+$/, "")
  : process.env.NODE_ENV === "development"
    ? "http://localhost:8000/api/v1"
    : "";

export async function apiRequest<T>(path: string, token: string, init: RequestInit = {}): Promise<T> {
  if (!API_BASE) {
    throw new Error("The EOSP API is not configured for this deployment. Please try again after the API service is connected.");
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = typeof body.detail === "string" ? body.detail : "The request could not be completed.";
    throw new Error(detail);
  }
  return body as T;
}

export const getModules = (token: string) => apiRequest<ModuleSummary[]>("/modules", token);
export const getModule = (token: string, id: string) => apiRequest<ModuleDetail>(`/modules/${encodeURIComponent(id)}`, token);
export const getProgress = (token: string) => apiRequest<ProgressSummary>("/progress/me", token);
export const completeModule = (token: string, id: string) => apiRequest<{ module_id: string; is_completed: boolean; message: string }>(`/modules/${encodeURIComponent(id)}/complete`, token, { method: "POST" });
export const getAssessment = (token: string, id: string) => apiRequest<Assessment>(`/modules/${encodeURIComponent(id)}/assessment`, token);
export const submitAssessment = (token: string, id: string, answers: Record<string, string>) => apiRequest<AssessmentResult>(`/modules/${encodeURIComponent(id)}/assessment/submit`, token, { method: "POST", body: JSON.stringify({ answers }) });

export const getBookmarks = (token: string) => apiRequest<Bookmark[]>("/bookmarks/me", token);
export const addBookmark = (token: string, module_id: string, section_title: string) =>
  apiRequest<Bookmark>("/bookmarks/me", token, { method: "POST", body: JSON.stringify({ module_id, section_title }) });
export const deleteBookmark = (token: string, id: string) =>
  apiRequest<void>(`/bookmarks/${encodeURIComponent(id)}`, token, { method: "DELETE" });
export const submitAssignment = (token: string, payload: { module_id: string; title: string; response_text: string }) =>
  apiRequest<AssignmentSubmission>("/assignments", token, { method: "POST", body: JSON.stringify(payload) });
export const getMyAssignments = (token: string) => apiRequest<AssignmentSubmission[]>("/assignments/me", token);
export const getInstructorAssignments = (token: string) => apiRequest<AssignmentSubmission[]>("/instructor/assignments", token);
export const reviewAssignment = (token: string, id: string, payload: { status: "reviewed" | "revision_requested"; feedback: string }) =>
  apiRequest<AssignmentSubmission>(`/instructor/assignments/${encodeURIComponent(id)}`, token, { method: "PATCH", body: JSON.stringify(payload) });
export const getLearningHistory = (token: string) => apiRequest<LearningHistoryItem[]>("/history/me", token);

export const getAdminOverview = (token: string) => apiRequest<AdminOverview>("/admin/overview", token);
export const getAdminUsers = (token: string) => apiRequest<AdminUser[]>("/users/?offset=0&limit=100", token);
export const updateAdminUserRole = (token: string, id: string, role: AdminUser["role"]) =>
  apiRequest<AdminUser>(`/users/${encodeURIComponent(id)}/role`, token, { method: "PATCH", body: JSON.stringify({ role }) });
export const updateAdminUserStatus = (token: string, id: string, is_active: boolean) =>
  apiRequest<AdminUser>(`/users/${encodeURIComponent(id)}/status`, token, { method: "PATCH", body: JSON.stringify({ is_active }) });
export const getContentReleases = (token: string, state = "pending") =>
  apiRequest<ContentRelease[]>(`/admin/content-releases?state=${encodeURIComponent(state)}&offset=0&limit=100`, token);
export const reviewContentRelease = (token: string, id: string, status: "approved" | "changes_requested" | "rejected", reviewer_notes: string) =>
  apiRequest<ContentRelease>(`/admin/content-releases/${encodeURIComponent(id)}`, token, { method: "PATCH", body: JSON.stringify({ status, reviewer_notes }) });
export const getAuditLogs = (token: string) => apiRequest<AuditLog[]>("/admin/audit-logs?offset=0&limit=100", token);

export const submitContentProposal = (token: string, payload: { module_id: string; title: string; version: string; change_notes: string }) =>
  apiRequest<ContentRelease>("/admin/content-releases", token, { method: "POST", body: JSON.stringify(payload) });
