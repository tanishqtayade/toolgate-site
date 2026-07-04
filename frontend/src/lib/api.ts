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
  
  // Create a clean fallback object that matches all properties safely
  const merged = {
    ...data,
    ...(data.result && typeof data.result === 'object' ? data.result : {}),
    ...(data.stats && typeof data.stats === 'object' ? data.stats : {}),
    ...(data.benchmarks && typeof data.benchmarks === 'object' ? data.benchmarks : {})
  };

  return merged as T;
}

export function fetchStats() {
  return request<{ ok: true; stats: StatsResponse; benchmarks: Benchmarks }>("/api/stats");
}

export function analyzePrompt(prompt: string, tau: number) {
  return request<{ ok: true; result: PlaygroundResult }>("/api/playground", {
    method: "POST",
    body: JSON.stringify({ prompt, tau }),
  });
}

export function fetchTauCurve() {
  return request<{ ok: true; curve: TauPoint[] }>("/api/playground/tau-curve");
}

export function subscribeNewsletter(email: string) {
  return request<{ ok: true; alreadySubscribed: boolean; totalSubscribers: number }>(
    "/api/newsletter",
    { method: "POST", body: JSON.stringify({ email }) }
  );
}
