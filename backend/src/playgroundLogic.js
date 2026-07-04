/**
 * Mock implementation of the Probe & Prefill decision the real ToolGate
 * linear probe would make. This is NOT the real model — it's a transparent
 * heuristic stand-in so the playground demo has something to react to.
 *
 * Real ToolGate: a logistic-regression probe reads hidden states from the
 * base model and outputs P(tool_needed). Here we approximate that signal
 * from surface features of the prompt so the demo behaves sensibly without
 * requiring a GPU or a loaded model.
 */

const TOOL_SIGNALS = [
  { pattern: /\d+\s*[*x×]\s*\d+/i, weight: 0.42, label: "arithmetic expression" },
  { pattern: /\d+\s*[+\-/÷]\s*\d+/i, weight: 0.32, label: "arithmetic expression" },
  { pattern: /\b(weather|forecast|temperature)\b/i, weight: 0.4, label: "live data lookup" },
  { pattern: /\b(stock|price|exchange rate|convert \d)/i, weight: 0.38, label: "live data lookup" },
  { pattern: /\b(today|current|latest|right now|this week)\b/i, weight: 0.22, label: "recency-dependent" },
  { pattern: /\b(search|look up|find out|browse)\b/i, weight: 0.3, label: "explicit search request" },
  { pattern: /\b(calculate|compute|sum|square root|factorial)\b/i, weight: 0.28, label: "computation request" },
  { pattern: /\b(schedule|calendar|book|reservation)\b/i, weight: 0.3, label: "external action" },
  { pattern: /\b(file|read|write|delete|run|execute)\b/i, weight: 0.25, label: "system/file action" },
  { pattern: /\b\d{4,}\b/, weight: 0.18, label: "large numeric literal" },
];

const NO_TOOL_SIGNALS = [
  { pattern: /\b(capital of|who wrote|define|what does .* mean|explain)\b/i, weight: 0.34, label: "static factual/general knowledge" },
  { pattern: /\b(poem|story|haiku|joke|write a)\b/i, weight: 0.4, label: "creative generation" },
  { pattern: /\b(summariz|paraphrase|rewrite)\b/i, weight: 0.3, label: "text transformation" },
  { pattern: /\b(opinion|think|feel|recommend|advice)\b/i, weight: 0.22, label: "subjective/reasoning" },
  { pattern: /\?$/, weight: 0.05, label: "simple question form" },
];

function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

export function analyzePrompt(prompt, tau = 0.5) {
  const text = prompt.trim();
  let score = -0.6; // slight prior toward "no tool needed"
  const matchedSignals = [];

  for (const s of TOOL_SIGNALS) {
    if (s.pattern.test(text)) {
      score += s.weight;
      matchedSignals.push({ label: s.label, direction: "tool" });
    }
  }
  for (const s of NO_TOOL_SIGNALS) {
    if (s.pattern.test(text)) {
      score -= s.weight;
      matchedSignals.push({ label: s.label, direction: "no_tool" });
    }
  }

  // Length gives a very mild push toward tool-use (longer, more complex asks).
  score += Math.min(text.length / 400, 0.15);

  const probability = Math.max(0.01, Math.min(0.99, sigmoid(score)));
  const toolNeeded = probability >= tau;

  const prefill = toolNeeded
    ? "I need to use a tool to answer this accurately."
    : "I can answer this directly without a tool.";

  return {
    prompt: text,
    probability: Number(probability.toFixed(4)),
    tau,
    toolNeeded,
    prefill,
    signals: matchedSignals,
  };
}

/**
 * Generates a synthetic tool-call-rate vs accuracy curve for the tau dial.
 * Mirrors the shape reported in the ToolGate write-up: as tau rises,
 * tool-call rate falls sharply while accuracy degrades slowly at first,
 * then more steeply past ~0.75.
 */
export function tauCurve() {
  const points = [];
  for (let tau = 0; tau <= 1.0001; tau += 0.05) {
    const t = Math.round(tau * 100) / 100;
    const toolCallRate = Math.max(0, 100 * Math.exp(-2.1 * t));
    const accuracyLoss = t < 0.75 ? 1.7 * (t / 0.75) : 1.7 + (t - 0.75) * 14;
    points.push({
      tau: t,
      toolCallRate: Number(toolCallRate.toFixed(1)),
      accuracy: Number((100 - accuracyLoss).toFixed(2)),
    });
  }
  return points;
}
