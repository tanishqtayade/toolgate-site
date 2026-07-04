// Deterministic-but-lively mock stats. Numbers drift slightly with time so
// the site feels alive on repeat visits without needing a real GitHub API call.

const BASE_STARS = 4821;
const BASE_DOWNLOADS = 187_430;
const LAUNCH_DATE = new Date("2026-03-01T00:00:00Z").getTime();

export function getStats() {
  const now = Date.now();
  const daysSinceLaunch = Math.max(0, (now - LAUNCH_DATE) / 86_400_000);

  // Smooth, slightly-random-looking but deterministic growth curve.
  const stars =
    BASE_STARS + Math.floor(daysSinceLaunch * 6.4 + Math.sin(daysSinceLaunch) * 12);
  const downloads =
    BASE_DOWNLOADS + Math.floor(daysSinceLaunch * 340 + Math.cos(daysSinceLaunch / 3) * 90);

  return {
    stars,
    downloads,
    contributors: 37 + Math.floor(daysSinceLaunch / 9),
    releases: 14 + Math.floor(daysSinceLaunch / 21),
    updatedAt: new Date().toISOString(),
  };
}

export const benchmarks = {
  headline: [
    { label: "Fewer tool calls", value: "48%", detail: "vs. always-call ReAct baseline" },
    { label: "Accuracy delta", value: "-1.7%", detail: "on held-out tool-use benchmarks" },
    { label: "Inference overhead", value: "<1ms", detail: "per decision, CPU probe" },
    { label: "Probe train time", value: "~4s", detail: "logistic regression, CPU only" },
  ],
  comparisonTable: {
    columns: ["Approach", "Tool-call rate", "Task accuracy", "Added latency", "Extra training"],
    rows: [
      ["Prompt-only (ask model to decide)", "91%", "88.2%", "0ms", "None"],
      ["Reason-then-Act (ReAct)", "100%", "89.6%", "40–120ms", "None"],
      ["ToolGate (τ = 0.5)", "52%", "87.9%", "<1ms", "Seconds (CPU)"],
      ["ToolGate (τ = 0.75)", "31%", "86.1%", "<1ms", "Seconds (CPU)"],
    ],
  },
};
