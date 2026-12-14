"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

// Only genuine, client-approved testimonials may be added here.
// Until then each slot is an explicitly marked placeholder showing the required fields.
const slots = [1, 2, 3].map((n) => ({
  id: n,
  quote: "Client testimonial goes here. Use the client's own words, with their approval, on the business result they experienced working with ABWAYS.",
  name: "Client name",
  role: "Designation, Company name",
}));

export function TestimonialCarousel() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const go = (d: number) => setI((v) => (v + d + slots.length) % slots.length);

  return (
    <div aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="mb-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="grid size-11 place-items-center rounded-lg border border-navy/15 bg-white text-navy transition-colors hover:border-orange"
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="grid size-11 place-items-center rounded-lg bg-navy text-white transition-colors hover:bg-orange hover:text-navy"
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
      <div className="overflow-hidden">
        <motion.ul
          className="flex touch-pan-y gap-[2.5%]"
          animate={{ x: `${-i * 82.5}%` }}
          transition={{ duration: reduce ? 0 : 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          onPanEnd={(_, info) => {
            if (info.offset.x < -60) go(1);
            else if (info.offset.x > 60) go(-1);
          }}
        >
          {slots.map((t, n) => (
            <li
              key={t.id}
              aria-hidden={n !== i}
              className={`card w-[80%] shrink-0 p-7 transition-opacity duration-500 sm:p-9 ${n === i ? "opacity-100" : "opacity-50"}`}
            >
              <div className="flex items-start justify-between">
                <Quote className="size-9 fill-orange text-orange" aria-hidden />
                <span className="rounded border border-line px-2 py-0.5 text-[11px] text-charcoal/50">Testimonial placeholder {t.id}</span>
              </div>
              <blockquote className="mt-5 font-display text-xl leading-snug text-charcoal/45 sm:text-2xl">{t.quote}</blockquote>
              <div className="mt-8 flex items-center gap-3 border-t border-line pt-5">
                <span className="grid size-11 place-items-center rounded-full border border-dashed border-charcoal/30 text-[10px] text-charcoal/50">
                  Photo
                </span>
                <span>
                  <span className="block font-semibold text-navy">{t.name}</span>
                  <span className="block text-[13px] text-charcoal/55">{t.role}</span>
                </span>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
      <div className="mt-6 flex gap-2" aria-hidden>
        {slots.map((t, n) => (
          <button
            key={t.id}
            type="button"
            tabIndex={-1}
            onClick={() => setI(n)}
            className={`h-1.5 rounded-full transition-all duration-300 ${n === i ? "w-8 bg-orange" : "w-2.5 bg-navy/20"}`}
          />
        ))}
      </div>
    </div>
  );
}
