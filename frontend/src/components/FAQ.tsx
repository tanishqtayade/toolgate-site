import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section } from "./Section";

const ITEMS = [
  {
    q: "Does it work with GPT-4 or Claude?",
    a: "No. ToolGate needs access to the model's hidden states, which closed APIs like GPT-4 or Claude don't expose. It's built for locally-served, open-weight models.",
  },
  {
    q: "Which models are supported?",
    a: "Anything you can load via HuggingFace Transformers or serve with vLLM — we've tested most thoroughly on Qwen2.5 and Llama 3 family models in the 3B–70B range.",
  },
  {
    q: "How does the probe train?",
    a: "It's a logistic regression fit on hidden states paired with tool-use labels. On CPU, training takes seconds for a few thousand examples — no GPU required.",
  },
  {
    q: "Is it production-ready?",
    a: "Yes, with the usual caveats of a young open-source project: pin your version, monitor tau drift if your traffic mix shifts, and treat 1.0 as a stability commitment we're actively working toward.",
  },
  {
    q: "What happens if the probe is wrong?",
    a: "A false 'no tool needed' costs you accuracy on that turn; a false 'tool needed' costs you one extra call. Tau lets you decide which mistake you'd rather make more often.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" eyebrow="FAQ" title="Questions people actually ask" align="left">
      <div className="max-w-2xl mx-auto divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
        {ITEMS.map((item, i) => (
          <div key={item.q} className="bg-[var(--color-surface)]">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left focus-ring"
              aria-expanded={open === i}
            >
              <span className="font-medium text-sm md:text-base">{item.q}</span>
              <ChevronDown
                size={16}
                className={`text-[var(--color-text-dim)] transition-transform shrink-0 ml-4 ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className="overflow-hidden transition-all duration-300"
              style={{ maxHeight: open === i ? "200px" : "0px" }}
            >
              <p className="px-5 pb-4 text-sm text-[var(--color-text-dim)] leading-relaxed">{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
