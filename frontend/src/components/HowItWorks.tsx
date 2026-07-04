import { motion } from "framer-motion";
import { Brain, GitBranch, Zap } from "lucide-react";
import { Section } from "./Section";
import { CodeBlock } from "./CodeBlock";

const STEPS = [
  {
    icon: Brain,
    title: "Probe",
    desc: "A lightweight logistic-regression probe reads the model's hidden states before it generates a single token.",
    code: `hidden = model.get_hidden_states(prompt)
p_tool = probe.predict_proba(hidden)`,
  },
  {
    icon: GitBranch,
    title: "Decide",
    desc: "The probability is compared against τ — one tunable knob that trades off tool-call rate against accuracy.",
    code: `tau = 0.5
needs_tool = p_tool >= tau`,
  },
  {
    icon: Zap,
    title: "Prefill",
    desc: "ToolGate injects a short steering sentence to guide generation toward the right decision immediately.",
    code: `prefill = (
  "I need to use a tool."
  if needs_tool else
  "I can answer directly."
)`,
  },
];

export function HowItWorks() {
  return (
    <Section
      eyebrow="How it works"
      title="Three steps, sub-millisecond"
      subtitle="No fine-tuning of the base model. No extra forward pass. The probe rides on hidden states you already computed."
    >
      <div className="grid md:grid-cols-3 gap-6">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-9 w-9 rounded-lg flex items-center justify-center bg-[linear-gradient(120deg,var(--color-accent-1),var(--color-accent-2))]">
                <s.icon size={17} className="text-white" />
              </div>
              <span className="text-xs font-mono text-[var(--color-text-dim)]">0{i + 1}</span>
              <h3 className="text-lg font-semibold ml-auto">{s.title}</h3>
            </div>
            <p className="text-sm text-[var(--color-text-dim)] leading-relaxed mb-4">{s.desc}</p>
            <div className="mt-auto">
              <CodeBlock code={s.code} language="python" />
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
