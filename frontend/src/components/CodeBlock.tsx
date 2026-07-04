import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: "python" | "bash" | "typescript" | "text";
  filename?: string;
}

// Lightweight, dependency-free syntax highlighting. Not a full tokenizer —
// just enough visual structure (keywords, strings, comments, numbers) to
// make code blocks feel alive without pulling in Prism/Shiki.
const KEYWORDS =
  /\b(import|from|def|class|return|if|else|elif|for|while|in|as|with|try|except|True|False|None|await|async|const|let|var|function|export|default|new|npm|pip|install|run|cd)\b/g;
const STRINGS = /("[^"\n]*"|'[^'\n]*'|`[^`]*`)/g;
const COMMENTS = /(#.*$|\/\/.*$)/gm;
const NUMBERS = /\b(\d+\.?\d*)\b/g;

function highlight(code: string) {
  const escaped = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const placeholders: string[] = [];
  const stash = (html: string) => {
    placeholders.push(html);
    return `\u0000${placeholders.length - 1}\u0000`;
  };

  let result = escaped.replace(COMMENTS, (m) => stash(`<span class="text-[#6b6b7b] italic">${m}</span>`));
  result = result.replace(STRINGS, (m) => stash(`<span class="text-[#a5d6a7]">${m}</span>`));
  result = result.replace(KEYWORDS, (m) => stash(`<span class="text-[#c792ea]">${m}</span>`));
  result = result.replace(NUMBERS, (m) => stash(`<span class="text-[#f78c6c]">${m}</span>`));

  result = result.replace(/\u0000(\d+)\u0000/g, (_m, i) => placeholders[Number(i)]);
  return result;
}

export function CodeBlock({ code, language = "text", filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-[var(--color-border)] bg-[#0d0d11] text-left">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--color-border)] bg-[#101014]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          {filename && <span className="ml-3 text-xs font-mono text-[var(--color-text-dim)]">{filename}</span>}
        </div>
        <button
          onClick={onCopy}
          className="flex items-center gap-1.5 text-xs font-mono text-[var(--color-text-dim)] hover:text-[var(--color-text)] transition-colors focus-ring rounded px-1.5 py-0.5"
          aria-label="Copy code"
        >
          {copied ? <Check size={13} className="text-[var(--color-good)]" /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] leading-relaxed">
        <code
          className={`language-${language} text-[#d4d4e0]`}
          dangerouslySetInnerHTML={{ __html: highlight(code) }}
        />
      </pre>
    </div>
  );
}
