const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export interface PlaygroundResult {
  prompt: string;
  probability: number;
  tau: number;
  toolNeeded: boolean;
  prefill: string;
  signals: { label: string; direction: "tool" | "no_tool" }[];
}

export interface StatsResponse {
  stars: number;
  downloads: number;
  contributors: number;
  releases: number;
  updatedAt: string;
}

export interface Benchmarks {
  headline: { label: string; value: string; detail: string }[];
  comparisonTable: { columns: string[]; rows: string[][] };
}

export interface TauPoint {
  tau: number;
  toolCallRate: number;
  accuracy: number;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok || data.ok === false) {
    throw new Error(data.error || `Request to ${path} failed`);
  }
  return data;
}

export async function fetchStats() {
  const data = await request<{ ok: true; stats: StatsResponse; benchmarks: Benchmarks }>("/api/stats");
  // Spread everything so components can destructure it directly OR as properties
  return { ...data, stats: data.stats, benchmarks: data.benchmarks };
}

export async function analyzePrompt(prompt: string, tau: number) {
  const data = await request<{ ok: true; result: PlaygroundResult }>("/api/playground", {
    method: "POST",
    body: JSON.stringify({ prompt, tau }),
  });
  return { ...data, result: data.result };
}

export async function fetchTauCurve() {
  const data = await request<{ ok: true; curve: TauPoint[] }>("/api/playground/tau-curve");
  return { ...data, curve: data.curve };
}

export function subscribeNewsletter(email: string) {
  return request<{ ok: true; alreadySubscribed: boolean; totalSubscribers: number }>(
    "/api/newsletter",
    { method: "POST", body: JSON.stringify({ email }) }
  );
}