import { useState } from "react";
import { Section } from "./Section";
import { CodeBlock } from "./CodeBlock";

const TABS = [
  {
    label: "Install",
    language: "bash" as const,
    code: `pip install toolgate

# or, from source
git clone https://github.com/tanishqtayade/toolgate
cd toolgate && pip install -e .`,
  },
  {
    label: "Basic Usage",
    language: "python" as const,
    code: `from toolgate import Gate
from transformers import AutoModelForCausalLM, AutoTokenizer

model = AutoModelForCausalLM.from_pretrained("Qwen/Qwen2.5-7B-Instruct")
tok = AutoTokenizer.from_pretrained("Qwen/Qwen2.5-7B-Instruct")

gate = Gate(model, tokenizer=tok, tau=0.5)

prompt = "What is 3847 * 92714?"
if gate.needs_tool(prompt):
    answer = call_tool(prompt)
else:
    answer = model.generate(prompt)`,
  },
  {
    label: "LangChain Integration",
    language: "python" as const,
    code: `from toolgate.integrations.langchain import ToolGateAgentExecutor
from langchain.agents import create_react_agent

agent = create_react_agent(llm, tools, prompt)
executor = ToolGateAgentExecutor(agent=agent, tools=tools, tau=0.6)

# Drops straight in — same .invoke() interface, fewer tool calls.
result = executor.invoke({"input": "Summarize this PR for me."})`,
  },
];

export function Quickstart() {
  const [active, setActive] = useState(0);

  return (
    <Section
      id="quickstart"
      eyebrow="Quickstart"
      title="Three lines to fewer tool calls"
      subtitle="Drop ToolGate in front of any HuggingFace or vLLM model. No fine-tuning of the base model required."
    >
      <div className="max-w-2xl mx-auto">
        <div className="flex gap-1 mb-4 rounded-lg bg-[var(--color-surface)] p-1 border border-[var(--color-border)] w-fit mx-auto">
          {TABS.map((t, i) => (
            <button
              key={t.label}
              onClick={() => setActive(i)}
              className={`text-sm px-3.5 py-1.5 rounded-md transition-colors focus-ring ${
                active === i ? "bg-[var(--color-accent-1)] text-white" : "text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <CodeBlock code={TABS[active].code} language={TABS[active].language} filename={TABS[active].label.toLowerCase().replace(/\s/g, "_") + (TABS[active].language === "bash" ? ".sh" : ".py")} />
      </div>
    </Section>
  );
}
