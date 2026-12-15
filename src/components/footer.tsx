import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "./logo";
import { site, cta } from "@/lib/site";
import { pillars, services } from "@/lib/services";
import { industries, solutions } from "@/lib/content";

// Simple monochrome marks; links stay "#" until official profiles are confirmed.
const socialIcons: Record<string, React.ReactNode> = {
  LinkedIn: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.55h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75V21h-4v-5.2c0-1.24-.02-2.84-1.83-2.84-1.83 0-2.11 1.36-2.11 2.75V21h-4V9.75Z" />
  ),
  Instagram: (
    <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.75a3.05 3.05 0 1 1 0-6.1 3.05 3.05 0 0 1 0 6.1ZM17.98 7.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 3c-2.44 0-2.75.01-3.71.05-3.27.15-5.09 1.96-5.24 5.24C3.01 9.25 3 9.56 3 12s.01 2.75.05 3.71c.15 3.27 1.96 5.09 5.24 5.24.96.04 1.27.05 3.71.05s2.75-.01 3.71-.05c3.27-.15 5.09-1.96 5.24-5.24.04-.96.05-1.27.05-3.71s-.01-2.75-.05-3.71c-.15-3.27-1.96-5.09-5.24-5.24C14.75 3.01 14.44 3 12 3Zm0 1.62c2.4 0 2.69.01 3.64.05 2.44.11 3.58 1.27 3.69 3.69.04.95.05 1.24.05 3.64s-.01 2.69-.05 3.64c-.11 2.42-1.25 3.58-3.69 3.69-.95.04-1.23.05-3.64.05s-2.69-.01-3.64-.05c-2.44-.11-3.58-1.27-3.69-3.69-.04-.95-.05-1.24-.05-3.64s.01-2.69.05-3.64c.11-2.42 1.25-3.58 3.69-3.69.95-.04 1.24-.05 3.64-.05Z" />
  ),
  Facebook: (
    <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46A21 21 0 0 0 14.25 4.34c-2.27 0-3.82 1.38-3.82 3.93v2.17H7.87v2.96h2.56V21h3.07Z" />
  ),
  YouTube: (
    <path d="M21.58 7.19a2.5 2.5 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.5 2.5 0 0 0-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81a2.5 2.5 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.5 2.5 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
  ),
};

// Cached so the footer stays fully prerendered (Cache Components).
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  const cols = [
    {
      title: "Services",
      links: pillars.map((p) => ({ label: p.title, href: `/services/${services.find((s) => s.pillar === p.id)!.slug}/` })),
    },
    { title: "Growth Solutions", links: solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}/` })) },
    { title: "Industries", links: industries.map((i) => ({ label: i.title, href: `/industries/${i.slug}/` })) },
    {
      title: "The Agency",
      links: [
        { label: "About ABWAYS", href: "/about/" },
        { label: "Growth OS", href: "/growth-framework/" },
        { label: "Case Studies", href: "/case-studies/" },
        { label: "Insights", href: "/insights/" },
        { label: "Contact", href: "/contact/" },
      ],
    },
  ];

  return (
    <footer className="bg-offwhite px-3 pb-3 pt-10 sm:px-6 sm:pb-6 sm:pt-16">
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[28px] bg-navy text-white">
        <div className="px-6 sm:px-10 lg:px-14">
          {/* Top strip */}
          <div className="flex flex-col gap-3 border-b border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" aria-label="ABWAYS home">
                <Logo variant="light" className="h-7" />
              </Link>
              <span className="hidden h-5 w-px bg-white/20 sm:block" aria-hidden />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                {site.category} · A CINET brand
              </span>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em]">
              <span className="text-yellow">Launch</span>
              <span className="text-white/30"> — </span>
              <span className="text-orange">Grow</span>
              <span className="text-white/30"> — </span>
              <span className="text-white">Scale</span>
            </p>
          </div>

          {/* CTA */}
          <div className="grid gap-8 border-b border-white/10 py-12 md:grid-cols-[1.4fr_1fr] md:items-end lg:py-16">
            <p className="font-display text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em]">
              Let&apos;s map the <span className="text-orange">next stage</span>
              <br className="hidden sm:block" /> of your business growth.
            </p>
            <div className="md:text-right">
              <Link
                href={cta.primary.href}
                className="group inline-flex items-center gap-2 text-lg font-semibold text-white hover:text-yellow"
              >
                {cta.primary.label}
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <p className="mt-2 text-sm text-white/55">
                or request a{" "}
                <Link href={cta.secondary.href} className="text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white">
                  Business Growth Audit
                </Link>
              </p>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {cols.map((c, i) => (
              <div
                key={c.title}
                className={`border-white/10 py-8 sm:px-6 lg:py-10 ${i > 0 ? "border-t sm:border-t-0" : ""} ${
                  i % 2 === 1 ? "sm:border-l" : ""
                } ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} ${
                  i % 2 === 0 ? "sm:pl-0" : ""
                } ${i === 2 ? "lg:pl-6" : ""}`}
              >
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
                  <span className="mr-2 text-orange">{String(i + 1).padStart(2, "0")}</span>
                  {c.title}
                </h2>
                <ul className="mt-5 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="group inline-flex items-center text-[14.5px] text-white/80 transition-colors hover:text-white"
                      >
                        <span className="mr-0 h-px w-0 bg-orange transition-all duration-200 group-hover:mr-2 group-hover:w-3" aria-hidden />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col gap-5 border-t border-white/10 py-6 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span>© <CopyrightYear /> {site.name}</span>
              <Link href="/privacy-policy/" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms/" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
              <Link href="/contact/" className="hover:text-white">
                Contact
              </Link>
            </div>
            <div className="flex items-center gap-5">
              <span className="font-display text-sm font-bold tracking-tight text-white">Beyond marketing. Into growth.</span>
              <ul className="flex items-center gap-1" aria-label="Social media">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      className="grid size-9 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                        {socialIcons[s.label]}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-4 max-w-3xl px-4 text-center text-xs leading-relaxed text-charcoal/60">
        {site.relationship} Company history since {site.parent.since} refers to CINET.{" "}
        <a href={site.parent.url} target="_blank" rel="noopener" className="font-semibold text-charcoal/80 underline-offset-4 hover:underline">
          {site.parent.display}
        </a>
      </p>
    </footer>
  );
}
