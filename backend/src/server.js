import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { addSubscriber, subscriberCount } from "./db.js";
import { analyzePrompt, tauCurve } from "./playgroundLogic.js";
import { getStats, benchmarks } from "./statsData.js";
import { getGithubStats } from "./githubStats.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());
app.use(morgan("dev"));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------------------------------------------------------------------------
// Health
// ---------------------------------------------------------------------------
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "toolgate-backend" });
});

// ---------------------------------------------------------------------------
// Newsletter
// ---------------------------------------------------------------------------
app.post("/api/newsletter", (req, res) => {
  const { email } = req.body || {};
  if (!email || typeof email !== "string" || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: "Please provide a valid email address." });
  }
  const inserted = addSubscriber(email.toLowerCase().trim());
  return res.status(200).json({
    ok: true,
    alreadySubscribed: !inserted,
    totalSubscribers: subscriberCount(),
  });
});

// ---------------------------------------------------------------------------
// Stats — real GitHub stars merged with existing mock downloads/contributors,
// plus the existing benchmarks object, unchanged.
// ---------------------------------------------------------------------------
app.get("/api/stats", async (req, res) => {
  const github = await getGithubStats();
  const mockStats = getStats();

  res.json({
    ok: true,
    stats: {
      ...mockStats,
      stars: github.live ? github.stars : mockStats.stars, // real when available, mock fallback otherwise
      updatedAt: github.updatedAt,
    },
    benchmarks,
  });
});

// ---------------------------------------------------------------------------
// Playground: single prompt analysis
// ---------------------------------------------------------------------------
app.post("/api/playground", (req, res) => {
  const { prompt, tau } = req.body || {};
  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({ ok: false, error: "Prompt is required." });
  }
  const parsedTau = typeof tau === "number" && tau >= 0 && tau <= 1 ? tau : 0.5;
  const result = analyzePrompt(prompt, parsedTau);
  res.json({ ok: true, result });
});

// ---------------------------------------------------------------------------
// Tau dial: full curve for the chart
// ---------------------------------------------------------------------------
app.get("/api/playground/tau-curve", (_req, res) => {
  res.json({ ok: true, curve: tauCurve() });
});

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`ToolGate backend listening on http://localhost:${PORT}`);
});