import { motion } from "framer-motion";
import { Cpu, GitFork, Layers, Timer, ToggleLeft, Zap } from "lucide-react";
import { Section } from "./Section";

const FEATURES = [
  { icon: Timer, title: "Lightweight", desc: "The probe trains in seconds on CPU — no GPU, no fine-tuning of the base model." },
  { icon: Zap, title: "Zero-latency", desc: "Adds under 1ms per decision. It rides on hidden states you already computed." },
  { icon: ToggleLeft, title: "One knob", desc: "τ is the only parameter you tune — a single dial for the cost/accuracy trade-off." },
  { icon: Layers, title: "Framework-agnostic", desc: "Works with raw HuggingFace, vLLM, or wrap any existing agent loop." },
  { icon: Cpu, title: "Open-weight support", desc: "Built for locally-served models — Qwen, Llama, and anything exposing hidden states." },
  { icon: GitFork, title: "Drop-in LangChain wrapper", desc: "Swap your executor for ToolGate's — same interface, fewer tool calls." },
];

export function Features() {
  return (
    <Section eyebrow="Why ToolGate" title="Built to disappear into your stack" subtitle="No new infrastructure, no new model to serve. One probe, one knob.">
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 hover:border-[var(--color-accent-1)]/50 transition-colors"
          >
            <f.icon size={20} className="text-[var(--color-accent-2)] mb-3" />
            <h3 className="font-semibold mb-1.5">{f.title}</h3>
            <p className="text-sm text-[var(--color-text-dim)] leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
