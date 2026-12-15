"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { caseStudySlots } from "@/lib/content";
import { casePhotos } from "@/lib/images";
import { demoCases } from "@/lib/demo";

// Demo case studies (see lib/demo.ts). Replace with real, client-approved stories before launch.
export function CaseShowcase() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const slot = caseStudySlots[i];
  const c = demoCases[slot.industry];
  const rows = [
    ["Business challenge", c.challenge],
    ["Strategy", c.strategy],
    ["Execution", c.execution],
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
            <div className="relative min-h-[260px] overflow-hidden">
              <Image src={casePhotos[slot.industry].src} alt={casePhotos[slot.industry].alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" aria-hidden />
              <span className="absolute left-5 top-5 rounded-md bg-yellow px-2 py-1 text-[12px] font-semibold text-navy">{slot.industry}</span>
            </div>
            <div className="p-7 sm:p-9">
              <h3 className="text-2xl font-bold text-navy">{c.client}</h3>
              <dl className="mt-6 space-y-4">
                {rows.map(([k, v]) => (
                  <div key={k} className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold text-navy">{k}</dt>
                    <dd className="text-[15px] leading-relaxed text-charcoal/75">{v}</dd>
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
                {c.outcomes.map((o) => (
                  <li key={o} className="rounded-xl border border-orange/25 bg-orange/[0.06] p-4">
                    <span className="grid size-7 place-items-center rounded-full bg-orange text-[13px] font-bold text-white" aria-hidden>✓</span>
                    <span className="mt-2 block text-[13px] font-semibold leading-snug text-navy">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
