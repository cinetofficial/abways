"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight, ChevronRight } from "lucide-react";
import { Logo } from "./logo";
import { cta, type NavItem } from "@/lib/site";
import { pillars, services } from "@/lib/services";
import { industries, solutions } from "@/lib/content";

const nav: NavItem[] = [
  {
    label: "Services",
    href: "/services/",
    children: pillars.map((p) => {
      const first = services.find((s) => s.pillar === p.id)!;
      return { label: p.title, href: `/services/${first.slug}/`, note: p.short };
    }),
  },
  {
    label: "Solutions",
    href: "/solutions/",
    children: solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}/` })),
  },
  {
    label: "Industries",
    href: "/industries/",
    children: industries.map((i) => ({ label: i.title, href: `/industries/${i.slug}/` })),
  },
  { label: "Growth OS", href: "/growth-framework/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
];

export function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const lastY = useRef(0);

  // Close the drawer on navigation (state-derived, no effect needed).
  if (openPath !== pathname) {
    setOpenPath(pathname);
    setOpen(false);
  }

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
          hidden && !open ? "-translate-y-[140%]" : "translate-y-0"
        }`}
      >
        <div
          className={`mx-auto flex h-15 max-w-[1320px] items-center justify-between gap-4 rounded-full border pl-5 pr-2 text-navy transition-[background-color,box-shadow,border-color] duration-300 sm:pl-6 ${
            scrolled || open
              ? "border-white/70 bg-white/75 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_14px_40px_-14px_rgb(21_23_45/0.4)] backdrop-blur-xl backdrop-saturate-150"
              : "border-white/60 bg-white/85 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_8px_32px_rgb(0_0_0/0.14)] backdrop-blur-xl backdrop-saturate-150"
          }`}
        >
          <Link href="/" aria-label="ABWAYS home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center">
              {nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.label} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center gap-1 px-3 py-2 text-[14.5px] font-semibold transition-colors hover:text-orange-ink ${
                        active ? "text-orange-ink" : "text-navy"
                      }`}
                    >
                      {item.label}
                      {item.children && (
                        <ChevronDown
                          className="size-3.5 opacity-60 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                          aria-hidden
                        />
                      )}
                      <span
                        aria-hidden
                        className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left bg-orange transition-transform duration-300 ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                    {item.children && (
                      <div className="invisible absolute left-0 top-full min-w-[19rem] pt-4 opacity-0 transition-[opacity,transform] duration-200 translate-y-1 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        <ul className="rounded-2xl border border-white/10 bg-navy/85 p-2 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_24px_48px_-16px_rgb(21_23_45/0.6)] backdrop-blur-xl">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                className="group/item flex gap-2 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.07]"
                              >
                                <ChevronRight
                                  className="mt-1 size-3.5 shrink-0 text-orange transition-transform group-hover/item:translate-x-0.5"
                                  aria-hidden
                                />
                                <span>
                                  <span className="block text-[14.5px] font-semibold">{c.label}</span>
                                  {c.note && <span className="mt-0.5 block text-[13px] leading-snug text-white/55">{c.note}</span>}
                                </span>
                              </Link>
                            </li>
                          ))}
                          <li className="mt-1 border-t border-white/10 px-3 pb-1.5 pt-3">
                            <Link href={item.href} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-yellow hover:underline">
                              View all {item.label.toLowerCase()} <ArrowRight className="size-3.5" aria-hidden />
                            </Link>
                          </li>
                        </ul>
                      </div>
                    )}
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
      </header>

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
