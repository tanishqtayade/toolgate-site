import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Section } from "./Section";
import type { Benchmarks as BenchmarksType } from "../lib/api";

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(value.replace(/[\d.]+/, "0"));

  useEffect(() => {
    if (!inView) return;
    const match = value.match(/-?[\d.]+/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const target = parseFloat(match[0]);
    const prefix = value.slice(0, match.index);
    const suffix = value.slice((match.index ?? 0) + match[0].length);
    const duration = 900;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      const current = target * progress;
      setDisplay(`${prefix}${Number.isInteger(target) ? Math.round(current) : current.toFixed(1)}${suffix}`);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}

interface BenchmarksProps {
  data: BenchmarksType | null;
}

export function BenchmarksSection({ data }: BenchmarksProps) {
  if (!data) return null;

  return (
    <Section
      id="benchmarks"
      eyebrow="Benchmarks"
      title="The numbers, unfiltered"
      subtitle="Measured on held-out tool-use benchmarks against locally-served Qwen2.5-7B-Instruct."
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-14">
        {data.headline.map((h) => (
          <motion.div
            key={h.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-center"
          >
            <div className="text-2xl md:text-3xl font-semibold gradient-text font-mono">
              <Counter value={h.value} />
            </div>
            <div className="text-sm mt-1.5 font-medium">{h.label}</div>
            <div className="text-xs text-[var(--color-text-dim)] mt-1">{h.detail}</div>
          </motion.div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[var(--color-border)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--color-surface)] text-left">
              {data.comparisonTable.columns.map((c) => (
                <th key={c} className="px-4 py-3 font-medium text-[var(--color-text-dim)] whitespace-nowrap">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.comparisonTable.rows.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-transparent" : "bg-[var(--color-surface)]/40"}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-4 py-3 whitespace-nowrap ${
                      j === 0 ? "font-medium" : "font-mono text-[var(--color-text-dim)]"
                    } ${row[0].startsWith("ToolGate") && j === 0 ? "text-[var(--color-accent-2)]" : ""}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
