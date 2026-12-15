"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { avatarPhotos } from "@/lib/images";
import { demoTestimonials } from "@/lib/demo";

// Demo testimonials (see lib/demo.ts). Replace with genuine, client-approved quotes before launch.
const slots = demoTestimonials.map((t, n) => ({ id: n + 1, ...t }));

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
              <Quote className="size-9 fill-orange text-orange" aria-hidden />
              <blockquote className="mt-5 font-display text-xl leading-snug text-navy sm:text-2xl">{t.quote}</blockquote>
              <div className="mt-8 flex items-center gap-3 border-t border-line pt-5">
                <Image
                  src={avatarPhotos[n % avatarPhotos.length].src}
                  alt=""
                  width={44}
                  height={44}
                  className="size-11 rounded-full object-cover ring-2 ring-white"
                />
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
