"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const ease = [0.2, 0.8, 0.2, 1] as const;

/* ── Scroll progress bar ────────────────────────────────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  return <motion.div className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-orange" style={{ scaleX }} aria-hidden />;
}

/* ── Magnetic wrapper: the element leans toward the cursor ──────────── */
export function Magnetic({ children, strength = 0.25 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 250, damping: 18 });
  const y = useSpring(0, { stiffness: 250, damping: 18 });
  return (
    <motion.span
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ── Reveal: fades a block up the first time it scrolls into view ────── */
export function Reveal({
  children,
  i = 0,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  i?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay: Math.min(i, 6) * 0.07, ease }}
    >
      {children}
    </Comp>
  );
}

/* ── Spotlight: one listener feeds the cursor position to the glass card under it ── */
export function Spotlight() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest<HTMLElement>(".card, .glass, .glass-ink");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    // Start once hydration has settled, so inline vars never clash with server HTML.
    const start = () => window.addEventListener("pointermove", onMove, { passive: true });
    const t = window.setTimeout(start, 1200);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return null;
}
