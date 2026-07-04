import { GithubIcon, TwitterIcon } from "./BrandIcons";

const COLUMNS = [
  { title: "Product", links: ["Docs", "Playground", "Benchmarks", "Changelog"] },
  { title: "Community", links: ["GitHub", "Discussions", "Contributing", "Discord"] },
  { title: "Company", links: ["About", "Blog", "License (MIT)"] },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-14">
      <div className="container-page grid md:grid-cols-4 gap-10">
        <div>
          <div className="font-semibold text-lg mb-2">ToolGate 🚪</div>
          <p className="text-sm text-[var(--color-text-dim)] max-w-xs leading-relaxed">
            Fewer tool calls, same accuracy. MIT licensed, built for open-weight agents.
          </p>
          <div className="fl/gex gap-3 mt-4">
            <a href="https://github.com/tanishqtayade/toolgate" aria-label="GitHub" className="text-[var(--color-text-dim)] hover:text-[var(--color-text)] focus-ring rounded">
              <GithubIcon size={18} />
            </a>
            <a href="https://twitter.com" aria-label="Twitter" className="text-[var(--color-text-dim)] hover:text-[var(--color-text)] focus-ring rounded">
              <TwitterIcon size={18} />
            </a>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-medium mb-3">{col.title}</h4>
            <ul className="space-y-2 text-sm text-[var(--color-text-dim)]">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-[var(--color-text)] transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-page mt-10 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between gap-2 text-xs text-[var(--color-text-dim)]">
        <span>© {new Date().getFullYear()} ToolGate. MIT License.</span>
        <span>Built with ToolGate — obviously.</span>
      </div>
    </footer>
  );
}
