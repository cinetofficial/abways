"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight, ArrowUpRight, Sparkles, type LucideIcon } from "lucide-react";
import { Logo } from "./logo";
import { cta, type NavItem } from "@/lib/site";
import { pillars, services } from "@/lib/services";
import { industries, objectives, solutions } from "@/lib/content";
import { icons, industryIcons } from "@/lib/icons";

type MegaChild = { label: string; href: string; note?: string; icon?: LucideIcon };
type MegaItem = Omit<NavItem, "children"> & { intro?: string; children?: MegaChild[] };

const solutionIcon = (slug: string) => icons[objectives.find((o) => o.solution === slug)?.icon ?? ""] ?? Sparkles;

const nav: MegaItem[] = [
  {
    label: "Services",
    href: "/services/",
    intro: "Five connected capabilities to launch, grow and scale your business.",
    children: pillars.map((p) => {
      const first = services.find((s) => s.pillar === p.id)!;
      return { label: p.title, href: `/services/${first.slug}/`, note: p.short, icon: icons[p.icon] };
    }),
  },
  {
    label: "Solutions",
    href: "/solutions/",
    intro: "Start from the outcome you want. We bring together the right capabilities to get you there.",
    children: solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}/`, note: s.forWhom, icon: solutionIcon(s.slug) })),
  },
  {
    label: "Industries",
    href: "/industries/",
    intro: "Growth strategies built around how your industry finds, chooses and buys.",
    children: industries.map((i) => ({ label: i.title, href: `/industries/${i.slug}/`, note: i.short, icon: industryIcons[i.slug] })),
  },
  { label: "Growth OS", href: "/growth-framework/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
];

const tones = [
  "from-navy to-navy-3 text-yellow",
  "from-orange to-[#ff9a5c] text-white",
  "from-yellow to-[#ffdc6b] text-navy",
];

export function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const [mega, setMega] = useState<string | null>(null);
  const lastY = useRef(0);
  const closeTimer = useRef(0);

  // Close the drawer and mega menu on navigation (state-derived, no effect needed).
  if (openPath !== pathname) {
    setOpenPath(pathname);
    setOpen(false);
    setMega(null);
  }

  const openMega = (label: string | null) => {
    window.clearTimeout(closeTimer.current);
    setMega(label);
  };
  // Small delay so moving the pointer from the link down into the panel doesn't flicker.
  const closeMega = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(null), 140);
  };

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega]);

  const current = nav.find((n) => n.label === mega && n.children);

  // Slide the bar away while scrolling down, bring it back on any scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 240);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <>
      <header
        className={`fixed inset-x-3 top-3 z-50 transition-transform duration-300 ease-out sm:inset-x-6 sm:top-4 ${
          hidden && !open && !mega ? "-translate-y-[140%]" : "translate-y-0"
        }`}
        onMouseLeave={closeMega}
      >
        <div
          className={`mx-auto flex h-15 max-w-[1320px] items-center justify-between gap-4 rounded-full border pl-5 pr-2 text-navy transition-[background-color,box-shadow,border-color] duration-300 sm:pl-6 ${
            scrolled || open
              ? "border-white/70 bg-white/75 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_14px_40px_-14px_rgb(21_23_45/0.4)] backdrop-blur-xl backdrop-saturate-150"
              : "border-white/60 bg-white/85 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_8px_32px_rgb(0_0_0/0.14)] backdrop-blur-xl backdrop-saturate-150"
          }`}
        >
          <Link href="/" aria-label="ABWAYS home" className="shrink-0">
            <Logo className="h-7 sm:h-8" />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center">
              {nav.map((item) => {
                const active = isActive(item.href);
                const isOpen = mega === item.label;
                return (
                  <li
                    key={item.label}
                    className="group relative"
                    onMouseEnter={() => openMega(item.children ? item.label : null)}
                    onFocus={() => openMega(item.children ? item.label : null)}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      aria-expanded={item.children ? isOpen : undefined}
                      aria-haspopup={item.children ? "true" : undefined}
                      className={`relative flex items-center gap-1 rounded-full px-3 py-2 text-[14.5px] font-semibold transition-colors hover:text-orange-ink ${
                        active || isOpen ? "text-orange-ink" : "text-navy"
                      } ${isOpen ? "bg-orange/10" : ""}`}
                    >
                      {item.label}
                      {item.children && (
                        <ChevronDown className={`size-3.5 opacity-60 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={cta.primary.href}
              className="group/cta hidden items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange hover:text-navy sm:inline-flex"
            >
              Book a Strategy Call
              <ArrowRight className="size-3.5 transition-transform group-hover/cta:translate-x-0.5" aria-hidden />
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full text-navy hover:bg-navy/5 xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* Mega menu: one wide glass panel under the bar */}
        <div
          className={`absolute inset-x-0 top-full hidden pt-3 transition-[opacity,transform,visibility] duration-300 ease-out xl:block ${
            current ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          }`}
          onMouseEnter={() => openMega(mega)}
        >
          {current && (
            <div
              key={current.label}
              className="mx-auto grid max-w-[1320px] grid-cols-[300px_1fr] gap-3 rounded-[28px] border border-white/90 bg-white/92 p-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.95),0_40px_80px_-30px_rgb(21_23_45/0.45)] backdrop-blur-2xl backdrop-saturate-150"
            >
              {/* Feature column */}
              <div className="relative isolate flex flex-col overflow-hidden rounded-[22px] bg-navy p-7 text-white">
                <span className="grid-lines absolute inset-0 -z-10 opacity-60" aria-hidden />
                <span className="absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-orange/35 blur-3xl" aria-hidden />
                <span className="absolute -bottom-20 -left-12 -z-10 size-44 rounded-full bg-yellow/15 blur-3xl" aria-hidden />
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] font-semibold text-white/85">
                  <Sparkles className="size-3.5 text-orange" aria-hidden />
                  {current.children!.length} {current.label.toLowerCase()}
                </span>
                <p className="mt-5 font-display text-[28px] font-bold leading-tight tracking-[-0.02em]">
                  {current.label}
                  <span className="text-orange">.</span>
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/70">{current.intro}</p>
                <Link
                  href={current.href}
                  className="group/all mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-orange to-[#ff9443] px-5 py-3 text-[14px] font-semibold text-navy shadow-[0_14px_30px_-12px_rgb(255_118_46/0.85)]"
                >
                  View all {current.label.toLowerCase()}
                  <ArrowRight className="size-4 transition-transform group-hover/all:translate-x-1" aria-hidden />
                </Link>
              </div>

              {/* Links */}
              <ul className={`grid content-start gap-2 p-2 ${current.children!.length > 4 ? "grid-cols-3" : "grid-cols-2"}`}>
                {current.children!.map((c, n) => {
                  const Icon = c.icon ?? Sparkles;
                  const here = pathname === c.href;
                  return (
                    <li key={c.href} className="mega-item" style={{ animationDelay: `${n * 35}ms` }}>
                      <Link
                        href={c.href}
                        onClick={() => setMega(null)}
                        className={`group/item flex h-full gap-3.5 rounded-[18px] border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:shadow-[0_18px_36px_-20px_rgb(21_23_45/0.45)] ${
                          here ? "border-orange/30 bg-orange/[0.06]" : "border-transparent"
                        }`}
                      >
                        <span
                          className={`grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br shadow-[0_10px_22px_-10px_rgb(21_23_45/0.55)] transition-transform duration-300 group-hover/item:-rotate-6 ${tones[n % 3]}`}
                        >
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-start justify-between gap-2">
                            <span className="font-display text-[15.5px] font-bold leading-snug text-navy">{c.label}</span>
                            <ArrowUpRight
                              className="mt-0.5 size-4 shrink-0 text-charcoal/30 transition-all duration-200 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-orange"
                              aria-hidden
                            />
                          </span>
                          {c.note && <span className="mt-1 line-clamp-2 block text-[13px] leading-snug text-charcoal/60">{c.note}</span>}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </header>

      {/* Dim the page behind an open mega menu */}
      <div
        aria-hidden
        onMouseEnter={closeMega}
        className={`fixed inset-0 z-40 hidden bg-navy/25 backdrop-blur-[3px] transition-opacity duration-300 xl:block ${
          current ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile panel — outside <header>: the bar's transform would become its containing block */}
      <div
        id="mobile-nav"
        className={`fixed inset-x-3 bottom-3 top-[5.25rem] z-40 overflow-y-auto rounded-3xl border border-white/10 bg-navy/90 px-5 pb-8 pt-2 text-white shadow-2xl backdrop-blur-xl transition-[opacity,transform] duration-300 sm:inset-x-6 xl:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <ul className="divide-y divide-white/10">
          {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact/" }].map((item: NavItem) => (
            <li key={item.label} className="py-1">
              {item.children ? (
                <details>
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-display text-2xl font-bold tracking-tight">
                    {item.label}
                    <ChevronDown className="size-4" aria-hidden />
                  </summary>
                  <ul className="mb-3 space-y-1 border-l-2 border-orange pl-4">
                    <li>
                      <Link href={item.href} className="block py-1.5 text-[15px] font-semibold text-yellow">
                        All {item.label}
                      </Link>
                    </li>
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block py-1.5 text-[15px] text-white/75">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link href={item.href} className="block py-3 font-display text-2xl font-bold tracking-tight">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Link
          href={cta.primary.href}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-orange px-5 py-4 font-semibold text-navy"
        >
          {cta.primary.label} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </>
  );
}
