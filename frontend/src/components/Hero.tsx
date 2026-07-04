import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { Button } from "./Button";
import { CodeBlock } from "./CodeBlock";

const SNIPPET = `from toolgate import Gate

gate = Gate(model, tau=0.5)
if gate.needs_tool(prompt):
    result = call_tool(prompt)`;

const BADGES = [
  { value: "48%", label: "fewer tool calls" },
  { value: "1.7%", label: "accuracy loss" },
  { value: "<1ms", label: "overhead" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-accent-2), transparent 70%)" }}
        aria-hidden
      />

      <div className="container-page relative grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--color-accent-2)] border border-[var(--color-border)] rounded-full px-3 py-1 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-good)] animate-pulse" />
            Open source · Probe &amp; Prefill
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.08]">
            Your agent already knows when to call a{" "}
            <span className="gradient-text">tool.</span>
          </h1>

          <p className="mt-6 text-lg text-[var(--color-text-dim)] leading-relaxed max-w-lg">
            ToolGate reads the signal your model already carries in its hidden
            states, and cuts unnecessary tool calls by up to{" "}
            <strong className="text-[var(--color-text)]">48%</strong> with{" "}
            <strong className="text-[var(--color-text)]">&lt;1ms</strong> overhead —
            no retraining, no extra API calls.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button as="a" href="#quickstart" size="lg" icon={<ArrowRight size={17} />}>
              Get Started
            </Button>
            <Button as="a" href="https://github.com/toolgate/toolgate" variant="secondary" size="lg" icon={<GithubIcon size={17} />}>
              View on GitHub
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            {BADGES.map((b) => (
              <div key={b.label}>
                <div className="text-2xl font-semibold gradient-text">{b.value}</div>
                <div className="text-xs text-[var(--color-text-dim)] mt-1">{b.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="glow-ring rounded-xl">
            <CodeBlock code={SNIPPET} language="python" filename="agent.py" />
          </div>
          <motion.div
            className="absolute -bottom-6 -left-6 glass rounded-lg px-4 py-3 text-xs font-mono hidden sm:block"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <span className="text-[var(--color-good)]">tool_needed=False</span>
            <div className="text-[var(--color-text-dim)] mt-0.5">p = 0.12, τ = 0.50</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
