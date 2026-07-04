import { useEffect, useRef } from "react";

/**
 * Renders a soft radial glow that follows the cursor across the whole page.
 * Uses CSS custom properties updated via rAF-throttled mousemove, so it never
 * triggers React re-renders — just a fixed, pointer-events-none overlay whose
 * background-position tracks the mouse.
 */
export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (raf.current !== null) return;
      raf.current = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.setProperty("--mx", `${pos.current.x}px`);
          ref.current.style.setProperty("--my", `${pos.current.y}px`);
          ref.current.style.opacity = "1";
        }
        raf.current = null;
      });
    };

    const onLeave = () => {
      if (ref.current) ref.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] transition-opacity duration-300"
      style={{
        opacity: 0,
        background:
          "radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,0.10), transparent 40%)",
      }}
    />
  );
}
