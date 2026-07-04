import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

interface Example {
  label: string;
  prompt: string;
  activations: number[]; // -1..1, illustrative "neuron" signal
  probability: number;
}

// Illustrative activation patterns per example — not real model internals,
// but shaped to be plausible and to visibly differ between tool-needed and
// direct-answer prompts, which is the actual point being demonstrated.
const EXAMPLES: Example[] = [
  {
    label: "Arithmetic",
    prompt: "What is 3847 * 92714?",
    activations: [0.82, 0.71, -0.2, 0.65, 0.9, -0.1, 0.58, 0.77, 0.3, -0.4, 0.68, 0.55],
    probability: 0.89,
  },
  {
    label: "Factual recall",
    prompt: "What is the capital of France?",
    activations: [-0.6, -0.75, 0.15, -0.5, -0.3, 0.4, -0.68, -0.55, 0.1, 0.2, -0.7, -0.4],
    probability: 0.08,
  },
  {
    label: "Live data",
    prompt: "What's the weather in Lisbon today?",
    activations: [0.55, 0.4, 0.7, 0.2, 0.6, 0.8, 0.1, 0.5, 0.65, 0.75, 0.3, 0.6],
    probability: 0.81,
  },
  {
    label: "Open-ended",
    prompt: "Explain how recursion works",
    activations: [-0.5, -0.6, -0.4, -0.3, -0.55, -0.2, -0.65, -0.45, -0.3, -0.5, -0.6, -0.35],
    probability: 0.11,
  },
];

const NEURON_COUNT = 12;

export function ProbeVisualization() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayed, setDisplayed] = useState<number[]>(EXAMPLES[0].activations);

  const active = EXAMPLES[activeIndex];

  useEffect(() => {
    // Animate bars toward the new example's values rather than snapping,
    // so switching examples reads as the probe "re-reading" the prompt.
    let raf: number;
    const start = performance.now();
    const from = displayed;
    const to = active.activations;
    const duration = 380;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayed(from.map((v, i) => v + (to[i] - v) * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

// @ts-ignore
const _weightedSum = useMemo(
  () => displayed.reduce((sum, v) => sum + v, 0) / displayed.length,
  [displayed]
);

  return (
    <div className="glow-ring rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
      <div className="flex flex-wrap gap-2 mb-8">
        {EXAMPLES.map((ex, i) => (
          <button
            key={ex.label}
            onClick={() => setActiveIndex(i)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-mono transition-colors border ${
              i === activeIndex
                ? "bg-[var(--color-accent-1)] border-[var(--color-accent-1)] text-white"
                : "border-[var(--color-border)] text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
            }`}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <p className="font-mono text-sm text-[var(--color-text-dim)] mb-6">
        "{active.prompt}"
      </p>

      <div className="grid md:grid-cols-[1fr_auto_140px] gap-6 items-center">
        {/* Neuron activation bars */}
        <div>
          <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)] mb-2">
            hidden state (layer 14, illustrative)
          </div>
          <div className="flex items-end gap-1.5 h-24">
            {Array.from({ length: NEURON_COUNT }).map((_, i) => {
              const v = displayed[i] ?? 0;
              const heightPct = Math.abs(v) * 100;
              const positive = v >= 0;
              return (
                <div key={i} className="flex-1 h-full flex flex-col justify-center">
                  <div
                    className="w-full rounded-sm transition-all"
                    style={{
                      height: `${Math.max(6, heightPct)}%`,
                      background: positive
                        ? "linear-gradient(180deg, var(--color-accent-2), var(--color-accent-1))"
                        : "linear-gradient(180deg, var(--color-warn), rgba(251,146,60,0.4))",
                      opacity: 0.55 + Math.abs(v) * 0.45,
                      marginTop: positive ? "auto" : 0,
                      marginBottom: positive ? 0 : "auto",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <ArrowRight
          size={20}
          className="text-[var(--color-text-dim)] hidden md:block justify-self-center"
        />

        {/* Resulting probability */}
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4 text-center">
          <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)] mb-1">
            probe output
          </div>
          <div
            className="text-3xl font-mono font-semibold"
            style={{
              color: active.probability >= 0.5 ? "var(--color-warn)" : "var(--color-good)",
            }}
          >
            {(active.probability * 100).toFixed(0)}%
          </div>
          <div className="text-[11px] text-[var(--color-text-dim)] mt-1">
            {active.probability >= 0.5 ? "needs tool" : "answer directly"}
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-[var(--color-text-dim)] leading-relaxed">
        A logistic regression reads a weighted combination of these
        activations — no fine-tuning, no extra forward pass. This view is
        illustrative; real activations span thousands of dimensions, not
        twelve.
      </p>
    </div>
  );
}