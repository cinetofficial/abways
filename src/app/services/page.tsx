import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button, CTASection, IconTile, PageHero, Section, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { AuditCard } from "@/components/cards";
import { pillars, servicesForPillar } from "@/lib/services";
import { icons } from "@/lib/icons";
import { cta } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Brand, Marketing, Performance, Growth & AI Automation",
  description:
    "Five integrated service pillars: brand strategy & consulting, digital marketing, performance marketing & lead generation, growth & revenue consulting, and AI-powered marketing automation.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Our services"
        title="Everything your business needs. To grow."
        text="Five service pillars that work as one system: from building your brand to acquiring customers and scaling revenue."
      >
        <Button href={cta.primary.href}>{cta.primary.label}</Button>
        <Button href={cta.secondary.href} variant="ghost">
          {cta.secondary.label}
        </Button>
      </PageHero>

      <Section tone="light">
        <SectionHead
          label="Five service pillars"
          title="A connected set of growth capabilities."
          text="Pick one pillar, or combine them. Every engagement starts from the same business-first strategy."
        />
        <div className="mt-14 space-y-6">
          {pillars.map((p, n) => {
            const pages = servicesForPillar(p.id);
            return (
              <Reveal key={p.id} i={n % 2}>
                <article id={p.id} className="card group grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.1fr_1fr]">
                  <div>
                    <div className="flex items-center gap-4">
                      <IconTile icon={icons[p.icon]} size="lg" />
                      <span className="font-display text-5xl font-bold text-navy/10">{p.number}</span>
                    </div>
                    <h2 className="mt-6 text-3xl font-bold text-navy">{p.title}</h2>
                    <p className="mt-3 leading-relaxed text-charcoal/70">{p.focus}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.offerings.map((o) => (
                        <li key={o} className="rounded-md bg-offwhite px-2.5 py-1 text-[12.5px] font-medium text-charcoal/80">
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ul className="grid content-start gap-3">
                    {pages.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}/`}
                          className="group/l flex items-center justify-between gap-4 rounded-xl border border-navy/10 bg-offwhite px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange/60 hover:bg-white"
                        >
                          <span>
                            <span className="block font-display text-lg font-bold text-navy">{s.title}</span>
                            <span className="mt-0.5 block text-[13.5px] text-charcoal/60">{s.heroHeadline}</span>
                          </span>
                          <ArrowUpRight className="size-5 shrink-0 text-charcoal/30 transition-colors group-hover/l:text-orange" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
          <div className="md:w-1/2 lg:w-1/3">
            <AuditCard />
          </div>
        </div>
      </Section>
      <CTASection />
    </>
  );
}
