const LOGOS = ["HuggingFace", "PyTorch", "Qwen", "Llama", "vLLM"];

export function SocialProof() {
  return (
    <div className="py-10 border-y border-[var(--color-border)]">
      <div className="container-page">
        <p className="text-center text-xs uppercase tracking-[0.18em] text-[var(--color-text-dim)] mb-6">
          Works with the open-weight stack
        </p>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
          {LOGOS.map((name) => (
            <span
              key={name}
              className="font-mono text-sm md:text-base text-[var(--color-text-dim)] opacity-70 hover:opacity-100 transition-opacity"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
