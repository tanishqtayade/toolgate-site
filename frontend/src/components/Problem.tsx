import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";
import { Section } from "./Section";

const SPAM_CALLS = ["search_web(...)", "calculator(...)", "search_web(...)", "lookup_db(...)", "search_web(...)"];
const GATED_CALLS = ["skip → answer directly", "calculator(...)", "skip → answer directly"];

export function Problem() {
  return (
    <Section
      eyebrow="The problem"
      title="Every ReAct agent calls tools it doesn't need"
      subtitle="Tool-augmented agents are trained to reach for a tool by default. That habit is expensive: extra API spend, extra latency, and a new failure mode on every call."
    >
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
        >
          <div className="flex items-center gap-2 text-[var(--color-warn)] text-sm font-medium mb-4">
            <XCircle size={16} /> Without ToolGate
          </div>
          <div className="space-y-2 font-mono text-sm">
            {SPAM_CALLS.map((c, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg bg-[#1a1a22] px-3 py-2">
                <span className="text-[var(--color-text-dim)]">{c}</span>
                <span className="text-[var(--color-warn)] text-xs">$0.004</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-[var(--color-text-dim)]">5 calls · 5 round-trips · $0.020</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-[var(--color-accent-1)]/40 bg-[var(--color-surface)] p-6 relative overflow-hidden"
        >
          <div className="flex items-center gap-2 text-[var(--color-good)] text-sm font-medium mb-4">
            <CheckCircle2 size={16} /> With ToolGate
          </div>
          <div className="space-y-2 font-mono text-sm">
            {GATED_CALLS.map((c, i) => (
              <div
                key={i}
                className={`flex items-center justify-between rounded-lg px-3 py-2 ${
                  c.startsWith("skip") ? "bg-[var(--color-good)]/10" : "bg-[#1a1a22]"
                }`}
              >
                <span className={c.startsWith("skip") ? "text-[var(--color-good)]" : "text-[var(--color-text-dim)]"}>
                  {c}
                </span>
                <span className="text-xs text-[var(--color-text-dim)]">{c.startsWith("skip") ? "$0" : "$0.004"}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-[var(--color-text-dim)]">2 real calls · 3 skipped · $0.008</p>
        </motion.div>
      </div>
    </Section>
  );
}
