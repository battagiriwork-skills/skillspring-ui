import type { QuizData, VocabWord } from "../activities/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

export class ApiError extends Error {}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("skillspring_token");
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const message = body.message ?? Object.values(body)[0] ?? "Something went wrong. Please try again.";
    throw new ApiError(String(message));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export interface AuthResponse {
  token: string;
  email: string;
  name: string;
  role: string;
}

export interface Material {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  contentType: string;
  description: string;
  content: string | null;
  passageTitle: string | null;
  passageBody: string | null;
  vocabulary: VocabWord[];
  quizzes: QuizData[];
  fileUrl: string;
  premium: boolean;
}

export const api = {
  register: (email: string, password: string, name: string) =>
    request<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name, role: "PARENT" }),
    }),

  login: (email: string, password: string) =>
    request<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  loginWithGoogle: (idToken: string) =>
    request<AuthResponse>("/api/auth/google", {
      method: "POST",
      body: JSON.stringify({ idToken }),
    }),

  materials: (params: { gradeLevel?: string; subject?: string } = {}) => {
    const query = new URLSearchParams();
    if (params.gradeLevel) query.set("gradeLevel", params.gradeLevel);
    if (params.subject) query.set("subject", params.subject);
    const suffix = query.toString() ? `?${query.toString()}` : "";
    return request<Material[]>(`/api/materials${suffix}`);
  },

  material: (id: string) => request<Material>(`/api/materials/${id}`),
};
