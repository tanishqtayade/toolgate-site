import { useEffect, useMemo, useRef, useState } from "react";
import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Section } from "./Section";
import { fetchTauCurve } from "../lib/api";
import type { TauPoint } from "../lib/api";

const MIN_ANGLE = -130;
const MAX_ANGLE = 130;

function angleForTau(tau: number) {
  return MIN_ANGLE + tau * (MAX_ANGLE - MIN_ANGLE);
}

export function TauDial() {
  const [curve, setCurve] = useState<TauPoint[]>([]);
  const [tau, setTau] = useState(0.5);
  const [dragging, setDragging] = useState(false);
  const knobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchTauCurve()
      .then(({ curve }) => setCurve(curve))
      .catch(() => setCurve([]));
  }, []);

  const current = useMemo(() => {
    if (curve.length === 0) return null;
    return curve.reduce((closest, p) => (Math.abs(p.tau - tau) < Math.abs(closest.tau - tau) ? p : closest));
  }, [curve, tau]);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const el = knobRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let angle = (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI + 90;
    if (angle > 180) angle -= 360;
    const clamped = Math.max(MIN_ANGLE, Math.min(MAX_ANGLE, angle));
    const newTau = (clamped - MIN_ANGLE) / (MAX_ANGLE - MIN_ANGLE);
    setTau(Math.round(newTau * 100) / 100);
  };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => updateFromPointer(e.clientX, e.clientY);
    const onUp = () => setDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging]);

  const angle = angleForTau(tau);
  const ticks = Array.from({ length: 11 }, (_, i) => i / 10);

  return (
    <Section
      id="tau-dial"
      eyebrow="The signature control"
      title="One knob. τ (tau)."
      subtitle="Turn it down for maximum accuracy. Turn it up to cut tool calls hard. Drag the dial — the chart updates live."
    >
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="flex flex-col items-center">
          <div
            ref={knobRef}
            role="slider"
            aria-valuemin={0}
            aria-valuemax={1}
            aria-valuenow={tau}
            aria-label="Tau threshold"
            tabIndex={0}
            onPointerDown={(e) => {
              setDragging(true);
              updateFromPointer(e.clientX, e.clientY);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowUp") setTau((t) => Math.min(1, Math.round((t + 0.05) * 100) / 100));
              if (e.key === "ArrowLeft" || e.key === "ArrowDown") setTau((t) => Math.max(0, Math.round((t - 0.05) * 100) / 100));
            }}
            className="relative h-64 w-64 rounded-full cursor-pointer select-none touch-none focus-ring"
            style={{
              background: "radial-gradient(circle at 50% 40%, #1a1a22, #0d0d11 70%)",
              boxShadow: "0 0 0 1px var(--color-border), inset 0 2px 12px rgba(0,0,0,0.6)",
            }}
          >
            {ticks.map((t) => {
              const a = angleForTau(t);
              return (
                <div
                  key={t}
                  className="absolute left-1/2 top-1/2 h-2 w-0.5 rounded-full bg-[var(--color-border)]"
                  style={{
                    transform: `rotate(${a}deg) translateY(-118px)`,
                    transformOrigin: "50% 0",
                  }}
                />
              );
            })}

            <div
              className="absolute left-1/2 top-1/2 h-24 w-24 -ml-12 -mt-12 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(145deg, #1c1c26, #101014)",
                boxShadow: "0 8px 24px -6px rgba(0,0,0,0.6), 0 0 0 1px var(--color-border)",
                transform: `rotate(${angle}deg)`,
                transition: dragging ? "none" : "transform 0.25s ease-out",
              }}
            >
              <div
                className="absolute top-2 h-3 w-1 rounded-full"
                style={{ background: "linear-gradient(180deg,var(--color-accent-1),var(--color-accent-2))" }}
              />
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-4xl font-mono font-semibold gradient-text">{tau.toFixed(2)}</span>
              <span className="text-xs text-[var(--color-text-dim)] mt-1">τ threshold</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-center w-full max-w-xs">
            <div>
              <div className="text-xl font-semibold text-[var(--color-text)]">
                {current ? `${current.toolCallRate}%` : "—"}
              </div>
              <div className="text-xs text-[var(--color-text-dim)]">tool-call rate</div>
            </div>
            <div>
              <div className="text-xl font-semibold text-[var(--color-text)]">
                {current ? `${current.accuracy}%` : "—"}
              </div>
              <div className="text-xs text-[var(--color-text-dim)]">accuracy</div>
            </div>
          </div>
        </div>

        <div className="h-72 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={curve} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="rate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="acc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#232330" vertical={false} />
              <XAxis dataKey="tau" tick={{ fill: "#9797a8", fontSize: 11 }} tickLine={false} axisLine={{ stroke: "#232330" }} />
              <YAxis tick={{ fill: "#9797a8", fontSize: 11 }} tickLine={false} axisLine={{ stroke: "#232330" }} width={36} />
              <Tooltip
                contentStyle={{ background: "#101014", border: "1px solid #232330", borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: "#9797a8" }}
              />
              <Area type="monotone" dataKey="toolCallRate" name="Tool-call rate %" stroke="#8b5cf6" fill="url(#rate)" strokeWidth={2} />
              <Area type="monotone" dataKey="accuracy" name="Accuracy %" stroke="#34d399" fill="url(#acc)" strokeWidth={2} />
              <ReferenceLine x={tau} stroke="#e9e9f0" strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Section>
  );
}
