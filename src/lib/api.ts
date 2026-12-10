import type { Assessment, AssessmentResult, ModuleDetail, ModuleSummary, ProgressSummary } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

export async function apiRequest<T>(path: string, token: string, init: RequestInit = {}): Promise<T> {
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
