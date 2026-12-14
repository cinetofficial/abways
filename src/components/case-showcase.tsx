"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { caseStudySlots } from "@/lib/content";

// Structure only: every value is a marked placeholder until a client approves real figures.
export function CaseShowcase() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const slot = caseStudySlots[i];
  const rows = [
    ["Business challenge", "Summarise the core business problem the client faced, in two or three sentences."],
    ["Strategy", "Explain the growth strategy ABWAYS defined and why it fit this business."],
    ["Execution", "Describe the campaigns, systems and creative delivered, and over what period."],
  ];

  return (
    <div>
      <div role="tablist" aria-label="Case studies" className="flex flex-wrap gap-2">
        {caseStudySlots.map((s, n) => (
          <button
            key={s.industry}
            type="button"
            role="tab"
            aria-selected={n === i}
            onClick={() => setI(n)}
            className={`rounded-lg border px-4 py-2.5 text-sm transition-all duration-200 ${
              n === i
                ? "border-orange bg-orange font-semibold text-navy shadow-[0_10px_24px_-12px_rgb(255_118_46/0.9)]"
                : "border-navy/12 bg-white text-charcoal hover:border-orange/60"
            }`}
          >
            <span className="font-semibold">Project {String.fromCharCode(65 + n)}</span> · {s.industry}
          </button>
        ))}
      </div>

      <div className="card mt-6 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="grid lg:grid-cols-[1fr_1.15fr]"
          >
            <div className="hatch-dark relative grid min-h-[260px] place-items-center p-6">
              <span className="absolute left-5 top-5 rounded-md bg-yellow px-2 py-1 text-[12px] font-semibold text-navy">{slot.industry}</span>
              <span className="text-[13px] text-white/60">Project image or campaign visual</span>
            </div>
            <div className="p-7 sm:p-9">
              <h3 className="flex items-center gap-3 text-2xl font-bold text-navy">
                Client name
                <span className="rounded bg-orange/15 px-2 py-0.5 text-[11px] font-semibold text-orange-ink">Placeholder</span>
              </h3>
              <dl className="mt-6 space-y-4">
                {rows.map(([k, v]) => (
                  <div key={k} className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold text-navy">{k}</dt>
                    <dd className="text-[15px] italic text-charcoal/55">{v}</dd>
                  </div>
                ))}
                <div className="grid gap-2 sm:grid-cols-[150px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-navy">Services delivered</dt>
                  <dd className="flex flex-wrap gap-2">
                    {slot.services.map((s) => (
                      <span key={s} className="rounded-md bg-offwhite px-2.5 py-1 text-[12.5px] font-medium text-charcoal/80">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              <ul className="mt-7 grid grid-cols-3 gap-3">
                {[1, 2, 3].map((m) => (
                  <li key={m} className="rounded-xl border border-orange/25 bg-orange/[0.06] p-4">
                    <span className="block font-display text-2xl font-bold text-navy/30">—</span>
                    <span className="mt-1 block text-[12.5px] text-charcoal/60">Result metric {m}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[12.5px] text-charcoal/50">Results will show verified figures only, added with client approval.</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
