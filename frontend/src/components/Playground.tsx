import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Sparkles, Wrench } from "lucide-react";
import { Section } from "./Section";
import { Button } from "./Button";
import { analyzePrompt } from "../lib/api";
import type { PlaygroundResult } from "../lib/api";

const EXAMPLES = [
  "What is 3847 * 92714?",
  "What is the capital of France?",
  "What's the weather in Lisbon today?",
  "Write a haiku about autumn.",
  "Convert 240 USD to EUR.",
];

export function Playground() {
  const [prompt, setPrompt] = useState(EXAMPLES[0]);
  const [tau] = useState(0.5);
  const [result, setResult] = useState<PlaygroundResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (text?: string) => {
    const p = (text ?? prompt).trim();
    if (!p) return;
    setLoading(true);
    setError(null);
    try {
      const { result } = await analyzePrompt(p, tau);
      setResult(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section
      id="playground"
      eyebrow="Try it live"
      title="Ask it anything. Watch it decide."
      subtitle="This hits the real ToolGate mock backend — the same probe logic (approximated here without a loaded model) that ships in the library."
    >
      <div className="max-w-2xl mx-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => {
                setPrompt(ex);
                run(ex);
              }}
              className="text-xs font-mono px-3 py-1.5 rounded-full border border-[var(--color-border)] text-[var(--color-text-dim)] hover:text-[var(--color-text)] hover:border-[var(--color-accent-1)] transition-colors focus-ring"
            >
              {ex}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && run()}
            placeholder="Type a prompt for the agent…"
            className="flex-1 rounded-lg bg-[#0d0d11] border border-[var(--color-border)] px-4 py-2.5 text-sm focus-ring outline-none placeholder:text-[var(--color-text-dim)]"
            aria-label="Prompt"
          />
          <Button onClick={() => run()} disabled={loading} icon={loading ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}>
            Analyze
          </Button>
        </div>

        {error && <p className="mt-3 text-sm text-[var(--color-warn)]">{error}</p>}

        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={result.prompt + result.probability}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 rounded-xl border border-[var(--color-border)] bg-[#0d0d11] p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                    result.toolNeeded ? "text-[var(--color-warn)]" : "text-[var(--color-good)]"
                  }`}
                >
                  <Wrench size={15} />
                  {result.toolNeeded ? "Tool needed" : "Answer directly"}
                </span>
                <span className="text-xs font-mono text-[var(--color-text-dim)]">
                  p = {result.probability.toFixed(3)} · τ = {result.tau}
                </span>
              </div>

              <div className="h-2 rounded-full bg-[#1a1a22] overflow-hidden mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.probability * 100}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="h-full bg-[linear-gradient(90deg,var(--color-accent-1),var(--color-accent-2))]"
                />
              </div>

              <p className="text-sm font-mono text-[var(--color-text-dim)]">
                Steering prefill: <span className="text-[var(--color-text)]">"{result.prefill}"</span>
              </p>

              {result.signals.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {result.signals.map((s, i) => (
                    <span
                      key={i}
                      className={`text-[11px] font-mono px-2 py-0.5 rounded-full border ${
                        s.direction === "tool"
                          ? "border-[var(--color-warn)]/40 text-[var(--color-warn)]"
                          : "border-[var(--color-good)]/40 text-[var(--color-good)]"
                      }`}
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
