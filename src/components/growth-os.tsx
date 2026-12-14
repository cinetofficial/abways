"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { growthOS } from "@/lib/services";
import { stageIcons } from "@/lib/icons";

// Five connected stages. It steps through them on its own while on screen,
// until the visitor clicks a stage, uses the arrows or the keyboard.
const STEP_MS = 4200;

export function GrowthOSDiagram({ showLink = true }: { showLink?: boolean }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const playing = auto && inView && !reduce;
  const n = growthOS.length;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, active, n]);

  const pick = (i: number) => {
    setAuto(false);
    setActive((i + n) % n);
  };
  const s = growthOS[active];

  return (
    <div ref={ref}>
      <p className="text-sm text-white/55 lg:text-right">Select a stage to see what happens inside it.</p>

      {/* Stage selector */}
      <div
        role="tablist"
        aria-label="ABWAYS Growth OS stages"
        className="relative mt-8 grid grid-cols-5 gap-2"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") pick(active + 1);
          if (e.key === "ArrowLeft") pick(active - 1);
        }}
      >
        <div className="absolute left-[10%] right-[10%] top-8 h-px bg-white/15 sm:top-10" aria-hidden />
        <motion.div
          className="absolute left-[10%] top-8 h-0.5 w-[80%] origin-left bg-orange sm:top-10"
          initial={false}
          animate={{ scaleX: active / (n - 1) }}
          transition={{ duration: reduce ? 0 : 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          aria-hidden
        />
        {growthOS.map((g, i) => {
          const Icon = stageIcons[i];
          const on = i === active;
          const done = i < active;
          return (
            <button
              key={g.n}
              type="button"
              role="tab"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              className="group relative z-10 flex flex-col items-center text-center"
            >
              <span
                className={`relative grid size-16 place-items-center rounded-full border-2 transition-all duration-300 sm:size-20 ${
                  on
                    ? "scale-110 border-orange bg-orange text-navy shadow-[0_0_0_10px_rgb(255_118_46/0.15),0_18px_40px_-12px_rgb(255_118_46/0.8)]"
                    : done
                      ? "border-orange/70 bg-navy text-orange"
                      : "border-white/20 bg-navy text-white/80 group-hover:border-orange/70 group-hover:text-orange"
                }`}
              >
                <Icon className="size-6 sm:size-7" aria-hidden />
                <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-yellow text-[11px] font-bold text-navy">
                  {g.n}
                </span>
              </span>
              <span
                className={`mt-4 font-display text-[12px] font-bold uppercase tracking-wide transition-colors sm:text-lg ${
                  on ? "text-orange" : "text-white"
                }`}
              >
                {g.title}
              </span>
              <span className="mt-2 hidden max-w-[24ch] text-[13px] leading-snug text-white/60 lg:block">{g.text}</span>
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div className="glass mt-12 overflow-hidden rounded-2xl" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.1fr_1.2fr_1fr]"
          >
            <div>
              <p className="text-sm font-semibold text-yellow">
                Stage {s.n} of 0{n}
              </p>
              <h3 className="mt-2 text-3xl font-bold text-white">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{s.text}</p>
              <div className="mt-6 flex gap-2">
                <button
                  type="button"
                  onClick={() => pick(active - 1)}
                  aria-label="Previous stage"
                  className="grid size-10 place-items-center rounded-lg border border-white/20 text-white transition-colors hover:border-yellow hover:text-yellow"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => pick(active + 1)}
                  aria-label="Next stage"
                  className="grid size-10 place-items-center rounded-lg border border-white/20 text-white transition-colors hover:border-yellow hover:text-yellow"
                >
                  <ChevronRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>
            <div>
              <p className="text-sm text-white/55">Questions we answer</p>
              <ul className="mt-3 space-y-2.5">
                {s.questions.map((q) => (
                  <li key={q} className="border-l-2 border-orange pl-3 text-[15px] font-medium text-white">
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm text-white/55">What you get</p>
              <ul className="mt-3 space-y-2.5">
                {s.get.map((g) => (
                  <li key={g} className="flex gap-2.5 text-[15px] text-white/90">
                    <Check className="mt-0.5 size-4 shrink-0 text-yellow" strokeWidth={3} aria-hidden />
                    {g}
                  </li>
                ))}
              </ul>
              {showLink && (
                <Link href="/growth-framework/" className="btn btn-primary group/btn mt-7">
                  Explore Our Growth Framework
                  <ArrowRight className="size-[18px] transition-transform group-hover/btn:translate-x-1" aria-hidden />
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
        {playing && (
          <motion.div
            key={`bar-${active}`}
            className="h-0.5 origin-left bg-orange/70"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: STEP_MS / 1000, ease: "linear" }}
            aria-hidden
          />
        )}
      </div>
    </div>
  );
}
