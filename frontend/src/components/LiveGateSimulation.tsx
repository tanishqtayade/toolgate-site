import { useEffect, useRef, useState } from "react";

interface Dot {
  id: number;
  x: number;
  y: number;
  needsTool: boolean;
  blockedAt: number | null; // timestamp when it hit the wall, null if still moving/passed
  speed: number;
}

const TAU = 0.5;
const SPAWN_INTERVAL_MS = 260;
const PANEL_WIDTH = 560;
const PANEL_HEIGHT = 300;
const WALL_X = PANEL_WIDTH * 0.62;
const BLOCK_FADE_MS = 900;

export function LiveGateSimulation() {
  const [dots, setDots] = useState<Dot[]>([]);
  const [requestsSeen, setRequestsSeen] = useState(0);
  const [callsSaved, setCallsSaved] = useState(0);
  const idRef = useRef(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
  }, []);

  // spawn new dots
  useEffect(() => {
    if (reduceMotion) return;
    const spawn = setInterval(() => {
      const needsTool = Math.random() < TAU;
      const id = idRef.current++;
      const y = 20 + Math.random() * (PANEL_HEIGHT - 40);
      const speed = 90 + Math.random() * 40; // px/sec

      setDots((prev) => [
        ...prev,
        { id, x: -10, y, needsTool, blockedAt: null, speed },
      ]);
      setRequestsSeen((n) => n + 1);
      if (!needsTool) setCallsSaved((n) => n + 1);
    }, SPAWN_INTERVAL_MS);
    return () => clearInterval(spawn);
  }, [reduceMotion]);

  // animate positions
  useEffect(() => {
    if (reduceMotion) return;
    let raf: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      setDots((prev) =>
        prev
          .map((d) => {
            // Tool-needed dots stop at the wall and fade out (blocked).
            if (d.needsTool) {
              if (d.x >= WALL_X && d.blockedAt === null) {
                return { ...d, x: WALL_X, blockedAt: now };
              }
              if (d.blockedAt !== null) {
                return d; // frozen at wall, fading via opacity in render
              }
              return { ...d, x: d.x + d.speed * dt };
            }
            // No-tool dots pass straight through.
            return { ...d, x: d.x + d.speed * dt };
          })
          .filter((d) => {
            if (d.needsTool && d.blockedAt !== null) {
              return now - d.blockedAt < BLOCK_FADE_MS;
            }
            return d.x < PANEL_WIDTH + 20;
          })
      );

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  const savedPct = requestsSeen > 0 ? Math.round((callsSaved / requestsSeen) * 100) : 0;

  return (
    <div className="glow-ring rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden w-full max-w-[600px]">
      <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--color-border)] font-mono text-xs">
        <div className="flex items-center gap-2 text-[var(--color-text-dim)]">
          <span className="h-2 w-2 rounded-full bg-[var(--color-good)] animate-pulse" />
          live gate simulation
        </div>
        <div className="text-[var(--color-text-dim)]">τ = {TAU.toFixed(2)}</div>
      </div>

      <div className="relative bg-grid" style={{ height: PANEL_HEIGHT, overflow: "hidden" }}>
        {reduceMotion ? (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-[var(--color-text-dim)]">
            Live simulation paused (reduced motion enabled)
          </div>
        ) : (
          <>
            {/* the wall */}
            <div
              className="absolute top-0 bottom-0 w-[3px]"
              style={{
                left: WALL_X,
                background:
                  "linear-gradient(180deg, transparent, var(--color-good) 15%, var(--color-good) 85%, transparent)",
                boxShadow: "0 0 16px 3px rgba(52,211,153,0.55)",
              }}
            />

            {dots.map((d) => {
              const blockedFade =
                d.blockedAt !== null
                  ? Math.max(0, 1 - (performance.now() - d.blockedAt) / BLOCK_FADE_MS)
                  : 1;
              return (
                <div
                  key={d.id}
                  className="absolute rounded-full"
                  style={{
                    left: d.x,
                    top: d.y,
                    width: d.needsTool ? 8 : 6,
                    height: d.needsTool ? 8 : 6,
                    opacity: d.needsTool && d.blockedAt !== null ? blockedFade : 1,
                    background: d.needsTool ? "var(--color-warn)" : "var(--color-accent-1)",
                    boxShadow: d.needsTool
                      ? "0 0 0 1px rgba(251,146,60,0.5), 0 0 14px 3px rgba(251,146,60,0.45)"
                      : "0 0 0 1px rgba(99,102,241,0.4), 0 0 10px 2px rgba(99,102,241,0.3)",
                  }}
                />
              );
            })}
          </>
        )}
      </div>

      <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--color-border)] font-mono text-xs">
        <span className="text-[var(--color-text-dim)]">
          requests seen: <span className="text-[var(--color-text)] font-semibold">{requestsSeen}</span>
        </span>
        <span className="text-[var(--color-text-dim)]">
          calls saved:{" "}
          <span className="text-[var(--color-good)] font-semibold">
            {callsSaved} ({savedPct}%)
          </span>
        </span>
      </div>
    </div>
  );
}
