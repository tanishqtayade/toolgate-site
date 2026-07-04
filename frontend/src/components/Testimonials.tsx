import { motion } from "framer-motion";
import { Section } from "./Section";

const QUOTES = [
  {
    quote: "We dropped ToolGate in front of our support agent and our tool-call bill fell by a third the same week.",
    name: "Priya Nataraj",
    role: "ML Infra Lead, indie SaaS",
  },
  {
    quote: "The tau dial is the first agent-efficiency control I've used that actually maps to a real trade-off.",
    name: "Marcus Webb",
    role: "Applied ML Engineer",
  },
  {
    quote: "Training the probe took four seconds on my laptop. Integrating it took an afternoon.",
    name: "Sofia Álvarez",
    role: "Open-source maintainer, agent tooling",
  },
];

export function Testimonials() {
  return (
    <Section eyebrow="From the community" title="What people are shipping with it">
      <div className="grid md:grid-cols-3 gap-5">
        {QUOTES.map((q, i) => (
          <motion.figure
            key={q.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 flex flex-col"
          >
            <blockquote className="text-sm leading-relaxed text-[var(--color-text)]">“{q.quote}”</blockquote>
            <figcaption className="mt-5 text-sm">
              <div className="font-medium">{q.name}</div>
              <div className="text-[var(--color-text-dim)] text-xs mt-0.5">{q.role}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
