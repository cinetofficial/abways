"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/*
 * PrismCarousel — a 3D coverflow. Side cards sit in greyscale; when a card
 * reaches the centre, a prism band sweeps across it and leaves full colour behind.
 * Items are rendered on the server and passed in as nodes.
 */

export type PrismItem = {
  key: string;
  href: string;
  title: string;
  text: string;
  art: React.ReactNode;
  icon?: React.ReactNode;
  cta?: string;
};

const AUTOPLAY_MS = 5200;

export function PrismCarousel({ items, label = "Carousel" }: { items: PrismItem[]; label?: string }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n]);
  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };
  const step = (d: number) => {
    setTouched(true);
    go(d);
  };

  // Autoplay while visible, until the visitor takes over.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || paused || touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [active, inView, paused, touched, go]);

  // Shortest signed distance around the ring, so the loop wraps smoothly.
  const offset = (i: number) => {
    let o = i - active;
    if (o > n / 2) o -= n;
    if (o < -n / 2) o += n;
    return o;
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div
        className="grid touch-pan-y select-none [perspective:1600px]"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        }}
      >
        {items.map((it, i) => {
          const o = offset(i);
          const a = Math.abs(o);
          const isActive = o === 0;
          return (
            <div
              key={it.key}
              aria-hidden={!isActive}
              onClick={isActive ? undefined : () => pick(i)}
              className={`prism-card col-start-1 row-start-1 mx-auto w-[min(78vw,540px)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.2,.75,.2,1)] [transform-style:preserve-3d] ${
                isActive ? "" : "cursor-pointer"
              }`}
              style={{
                transform: `translateX(${o * 64}%) translateZ(${-a * 140}px) rotateY(${o * -32}deg)`,
                opacity: a > 2 ? 0 : 1 - a * 0.18,
                zIndex: 10 - a,
                pointerEvents: a > 2 ? "none" : undefined,
              }}
            >
              <div className={`card overflow-hidden bg-white! [backdrop-filter:none]! ${isActive ? "shadow-[0_40px_80px_-40px_rgb(21_23_45/0.6)]" : ""}`}>
                {/* Art: grey copy underneath, colour copy revealed on activation */}
                <div className="relative aspect-[17/9] overflow-hidden">
                  <div className="absolute inset-0 brightness-[0.8] grayscale">{it.art}</div>
                  <div
                    className="absolute inset-0 transition-[clip-path] duration-[900ms] ease-[cubic-bezier(.6,0,.2,1)]"
                    style={{ clipPath: isActive ? "inset(0 0 0 0)" : "inset(0 100% 0 0)" }}
                  >
                    {it.art}
                  </div>
                  {isActive && <span key={`sweep-${active}`} className="prism-sweep" aria-hidden />}
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="flex items-center gap-2.5 text-lg font-bold text-navy sm:text-xl">
                    {it.icon}
                    {it.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-charcoal/70">{it.text}</p>
                  {isActive ? (
                    <Link
                      href={it.href}
                      className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-orange-ink"
                    >
                      {it.cta ?? "Learn more"}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  ) : (
                    <span className="mt-5 inline-flex text-sm font-semibold text-charcoal/40">{it.cta ?? "Learn more"}</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-10 flex items-center justify-center gap-5">
        <button type="button" onClick={() => step(-1)} aria-label="Previous" className="grid size-11 place-items-center rounded-full border border-navy/15 bg-white/70 text-navy backdrop-blur transition-colors hover:border-orange hover:bg-orange">
          <ArrowLeft className="size-4" aria-hidden />
        </button>
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {items.map((it, i) => (
            <button
              key={it.key}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={it.title}
              onClick={() => pick(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-orange" : "w-2 bg-navy/20 hover:bg-navy/40"}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => step(1)} aria-label="Next" className="grid size-11 place-items-center rounded-full border border-navy/15 bg-white/70 text-navy backdrop-blur transition-colors hover:border-orange hover:bg-orange">
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {items[active].title}, {active + 1} of {n}
      </p>
    </div>
  );
}
