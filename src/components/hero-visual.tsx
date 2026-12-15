"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Hero visual: one animated "growth system" panel.
 * A light travels up the growth curve; as it passes, the Launch / Grow / Scale
 * milestones light up and the Growth OS stage row below advances in step.
 * No numbers or results are shown — it illustrates the method, not claims.
 */

const STAGES = ["Discover", "Position", "Attract", "Convert", "Scale"];
const MILESTONES = [
  { label: "Launch", at: 0.18 },
  { label: "Grow", at: 0.55 },
  { label: "Scale", at: 0.93 },
];
const CURVE = "M24 232 C 110 228, 150 196, 205 170 S 318 118, 365 88 S 448 36, 500 24";
const LOOP_MS = 8000;

type Pt = { x: number; y: number };

export function HeroVisual() {
  const path = useRef<SVGPathElement>(null);
  const comet = useRef<SVGGElement>(null);
  const [pts, setPts] = useState<Pt[]>([]);
  const [stage, setStage] = useState(-1);
  const [lit, setLit] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const p = path.current;
    if (!p) return;
    const len = p.getTotalLength();
    // Read curve points once the SVG is mounted (not available during server render).
    setPts(MILESTONES.map((m) => p.getPointAtLength(len * m.at)));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setStage(STAGES.length - 1);
      setLit(MILESTONES.length);
      return;
    }

    let raf = 0;
    let start = 0;
    let visible = true;
    let lastStage = -2;
    let lastLit = -1;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(p);

    function tick(now: number) {
      raf = 0;
      if (!visible) return;
      if (!start) start = now;
      // Wait for the curve's draw-in, then loop.
      const elapsed = now - start - 1400;
      const t = elapsed < 0 ? 0 : (elapsed % LOOP_MS) / LOOP_MS;
      const travel = Math.min(1, t / 0.9); // last 10% of the loop: hold at the top
      const pt = p!.getPointAtLength(len * travel);
      const fade = elapsed < 0 ? 0 : t < 0.04 ? t / 0.04 : t > 0.94 ? (1 - t) / 0.06 : 1;
      if (comet.current) {
        comet.current.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        comet.current.style.opacity = String(fade);
      }
      const s = elapsed < 0 ? -1 : Math.min(STAGES.length - 1, Math.floor(travel * STAGES.length));
      const l = elapsed < 0 ? 0 : MILESTONES.filter((m) => travel >= m.at).length;
      if (s !== lastStage) setStage((lastStage = s));
      if (l !== lastLit) setLit((lastLit = l));
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <div className="relative">
      {/* Panel header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-orange/70" />
            <span className="relative size-2.5 rounded-full bg-orange" />
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">ABWAYS Growth OS</span>
        </div>
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-yellow/80" />
        </div>
      </div>

      {/* Chart */}
      <svg viewBox="0 0 524 262" className="mt-4 h-auto w-full overflow-visible" role="img" aria-label="A growth curve rising through Launch, Grow and Scale">
        <defs>
          <linearGradient id="hv-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#FFC928" />
            <stop offset="1" stopColor="#FF762E" />
          </linearGradient>
          <linearGradient id="hv-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#FF762E" stopOpacity=".38" />
            <stop offset="1" stopColor="#FF762E" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="hv-glow">
            <stop offset="0" stopColor="#FFE29A" />
            <stop offset=".35" stopColor="#FFC928" stopOpacity=".85" />
            <stop offset="1" stopColor="#FF762E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grid */}
        {[52, 112, 172, 232].map((y) => (
          <line key={y} x1="0" x2="524" y1={y} y2={y} stroke="rgba(255,255,255,.07)" strokeDasharray="3 7" />
        ))}

        {/* Soft rising columns */}
        {[200, 176, 150, 122, 92, 60].map((y, i) => (
          <rect
            key={y}
            className="grow"
            x={30 + i * 82}
            y={y}
            width="40"
            height={262 - y}
            rx="8"
            fill="rgba(255,255,255,.05)"
            style={{ animationDelay: `${0.25 + i * 0.08}s` }}
          />
        ))}

        {/* Area + curve */}
        <path d={`${CURVE} L500 262 L24 262 Z`} fill="url(#hv-area)" className="rise [animation-delay:.9s]" />
        <path ref={path} d={CURVE} fill="none" stroke="url(#hv-line)" strokeWidth="5" strokeLinecap="round" className="draw" />

        {/* Milestones */}
        {pts.map((pt, i) => {
          const on = i < lit;
          const m = MILESTONES[i];
          const labelY = pt.y - 44;
          return (
            <g key={m.label} className="rise" style={{ animationDelay: `${1 + i * 0.2}s` }}>
              <circle cx={pt.x} cy={pt.y} r={on ? 16 : 11} fill={on ? "rgba(255,201,40,.18)" : "transparent"} style={{ transition: "all .5s" }} />
              <circle
                cx={pt.x}
                cy={pt.y}
                r="7"
                fill={on ? "#FFC928" : "#15172D"}
                stroke={on ? "#FFC928" : "rgba(255,255,255,.45)"}
                strokeWidth="3"
                style={{ transition: "all .4s" }}
              />
              <g style={{ transition: "opacity .4s", opacity: on ? 1 : 0.55 }}>
                <rect x={pt.x - 38} y={labelY} width="76" height="28" rx="14" fill={on ? "#fff" : "rgba(255,255,255,.1)"} style={{ transition: "fill .4s" }} />
                <text
                  x={pt.x}
                  y={labelY + 18.5}
                  textAnchor="middle"
                  fontFamily="var(--font-grotesk), sans-serif"
                  fontWeight="700"
                  fontSize="13"
                  fill={on ? "#15172D" : "rgba(255,255,255,.85)"}
                  style={{ transition: "fill .4s" }}
                >
                  {m.label}
                </text>
              </g>
            </g>
          );
        })}

        {/* Travelling light */}
        {!still && (
          <g ref={comet} style={{ opacity: 0 }} aria-hidden>
            <circle r="26" fill="url(#hv-glow)" />
            <circle r="5" fill="#fff" />
          </g>
        )}
      </svg>

      {/* Growth OS stage row */}
      <ol className="mt-5 grid grid-cols-5 gap-1.5 sm:gap-2" aria-label="Growth OS stages">
        {STAGES.map((s, i) => {
          const done = i < stage;
          const now = i === stage;
          return (
            <li key={s} className="min-w-0">
              <div className="relative h-1.5 overflow-hidden rounded-full bg-white/10">
                <span
                  className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-yellow to-orange ${
                    now && !still ? "hv-fill" : ""
                  }`}
                  style={{ width: done || (now && still) ? "100%" : now ? undefined : "0%" }}
                />
              </div>
              <p
                className={`mt-2 text-[9px] font-semibold uppercase leading-tight transition-colors duration-300 sm:text-[11px] sm:tracking-[0.08em] ${
                  now ? "text-white" : done ? "text-white/60" : "text-white/35"
                }`}
              >
                <span className={`block sm:inline ${now ? "text-orange" : ""}`}>0{i + 1}</span> {s}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
