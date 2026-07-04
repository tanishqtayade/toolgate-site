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
//
// IMPORTANT: this runs as a SINGLE combined regex pass. Running separate
// sequential .replace() passes (comments, then strings, then keywords, then
// numbers) is tempting but breaks: each pass's stashed placeholder text
// contains digits (e.g. a "\u0000{index}\u0000" marker), and a later NUMBERS
// pass will happily match digits *inside* an earlier pass's placeholder,
// corrupting it. A single alternation regex avoids this entirely since each
// character position is only ever matched once.
const TOKEN_PATTERN =
  /(#.*$|\/\/.*$)|("[^"\n]*"|'[^'\n]*'|`[^`]*`)|(\b(?:import|from|def|class|return|if|else|elif|for|while|in|as|with|try|except|True|False|None|await|async|const|let|var|function|export|default|new)\b)|(\b\d+\.?\d*\b)/gm;

function highlight(code: string): string {
  const escaped = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped.replace(
    TOKEN_PATTERN,
    (match, comment, string, keyword, number) => {
      if (comment) return `<span class="text-[#6b6b7b] italic">${comment}</span>`;
      if (string) return `<span class="text-[#a5d6a7]">${string}</span>`;
      if (keyword) return `<span class="text-[#c792ea]">${keyword}</span>`;
      if (number) return `<span class="text-[#f78c6c]">${number}</span>`;
      return match;
    }
  );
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