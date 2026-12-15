import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection, IconTile, PageHero, Section, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { ObjectiveCard } from "@/components/cards";
import { objectives, solutions } from "@/lib/content";
import { icons } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Growth Solutions — Launch, Brand, Leads, Revenue & Automation Systems",
  description:
    "ABWAYS growth solutions combine multiple services into complete systems: Business Launch, Brand Growth, Lead Generation, Revenue Growth and Marketing Automation.",
  alternates: { canonical: "/solutions/" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Solutions" }]}
        eyebrow="Growth solutions"
        title="Start from the outcome. We bring the system."
        text="Start from your goal, not from marketing jargon. Each growth solution combines the ABWAYS services you need into one connected system."
      />

      <Section tone="white">
        <SectionHead
          label="Solutions by business objective"
          title="What does your business need right now?"
          text="Choose the outcome you want. Each card shows the problem we see most often and how we solve it."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {objectives.map((o, n) => (
            <Reveal as="li" i={n} key={o.label}>
              <ObjectiveCard o={o} n={n} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="light">
        <SectionHead label="Five growth systems" title="Pick the system that matches your stage." />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, n) => {
            const o = objectives.find((x) => x.solution === s.slug);
            return (
              <Reveal as="li" i={n} key={s.slug}>
                <Link href={`/solutions/${s.slug}/`} className="card card-hover group flex h-full flex-col p-7">
                  <div className="flex items-start justify-between">
                    <IconTile icon={icons[o?.icon ?? "trending"]} />
                    <span className="font-display text-4xl font-bold text-navy/10">0{n + 1}</span>
                  </div>
                  <h2 className="mt-6 text-xl font-bold text-navy">{s.title}</h2>
                  <p className="mt-1 text-sm font-medium text-orange-ink">{s.forWhom}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-charcoal/70">{s.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy group-hover:text-orange-ink">
                    Explore the system <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Section>
      <CTASection />
    </>
  );
}
