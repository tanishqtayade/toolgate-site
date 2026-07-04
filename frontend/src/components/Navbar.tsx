import { useEffect, useState } from "react";
import { Menu, Moon, Star, Sun, X } from "lucide-react";
import { Button } from "./Button";

const LINKS = [
  { label: "Docs", href: "#quickstart" },
  { label: "Playground", href: "#playground" },
  { label: "Benchmarks", href: "#benchmarks" },
  { label: "Blog", href: "#faq" },
];

interface NavbarProps {
  stars: number | null;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function Navbar({ stars, theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-page flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-2 font-semibold text-lg tracking-tight focus-ring rounded">
          <span>ToolGate</span>
          <span aria-hidden>🚪</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[var(--color-text-dim)]">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-[var(--color-text)] transition-colors focus-ring rounded">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-[var(--color-border)] text-[var(--color-text-dim)] hover:text-[var(--color-text)] focus-ring transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Button
            as="a"
            href="https://github.com/tanishqtayade/toolgate"
            variant="secondary"
            size="md"
            icon={<Star size={15} />}
          >
            {stars !== null ? stars.toLocaleString() : "—"}
          </Button>
          <Button as="a" href="#quickstart" variant="primary" size="md">
            Get Started
          </Button>
        </div>

        <button
          className="md:hidden p-2 text-[var(--color-text-dim)] focus-ring rounded"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass border-t border-[var(--color-border)] px-6 py-5 flex flex-col gap-4">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-[var(--color-text-dim)]">
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <Button as="a" href="https://github.com/tanishqtayade/toolgate" variant="secondary" icon={<Star size={15} />}>
              Star
            </Button>
            <Button as="a" href="#quickstart" variant="primary">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
