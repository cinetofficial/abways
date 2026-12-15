import Image from "next/image";
import { teamPhotos } from "@/lib/images";
import { demoTeam } from "@/lib/demo";
import type { Metadata } from "next";
import { ArrowUpRight, ChartLine, Compass, Workflow } from "lucide-react";
import { Button, CTASection, Eyebrow, IconTile, PageHero, Section, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { ApproachSection, WhySection } from "@/components/sections";
import { growthOS } from "@/lib/services";
import { stageIcons } from "@/lib/icons";
import { cta, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About ABWAYS — Business Growth Agency",
  description:
    "ABWAYS is a Business Growth Agency and a specialised brand of CINET IT Solutions Pvt. Ltd., helping businesses launch, build brands, acquire customers and scale revenue.",
  alternates: { canonical: "/about/" },
};

const principles = [
  { icon: Compass, title: "Business outcomes first", text: "We measure marketing by what it does for pipeline, revenue and growth — not by activity." },
  { icon: Workflow, title: "Systems over one-off campaigns", text: "Connected strategy, marketing and automation that keep working after launch day." },
  { icon: ChartLine, title: "Evidence over opinion", text: "Tracking, testing and honest reporting decide where the next rupee goes." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        title="Beyond marketing. Into business growth."
        text="ABWAYS is a business growth agency. We help businesses launch, build powerful brands, attract customers, generate qualified leads, increase revenue and scale."
      >
        <Button href={cta.primary.href}>{cta.primary.label}</Button>
      </PageHero>

      {/* WHO WE ARE */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-4 text-4xl font-bold leading-[1.05] text-navy sm:text-5xl">
              A strategic growth partner, <span className="mark">not a posting service.</span>
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-charcoal/75">
            <p>
              ABWAYS is not a conventional digital marketing agency that simply sells social media posts and advertisements. We work as a
              strategic business growth partner.
            </p>
            <p>
              We bring together strategic consulting, creative marketing, performance marketing and AI-powered growth systems, and we
              connect every activity to one growth plan.
            </p>
          </div>
        </div>
      </Section>

      {/* PHILOSOPHY */}
      <Section tone="dark">
        <div className="glow absolute inset-0 -z-10" aria-hidden />
        <Eyebrow light>Our philosophy</Eyebrow>
        <h2 className="h-sec mt-4 max-w-3xl">
          We don&apos;t just market businesses. <span className="text-orange">We build growth systems.</span>
        </h2>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {principles.map((p, n) => (
            <Reveal as="li" i={n} key={p.title}>
              <div className="glass group h-full rounded-2xl p-7">
                <IconTile icon={p.icon} tone="glass" />
                <h3 className="mt-6 text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="glass rounded-2xl p-7">
            <p className="text-sm font-semibold text-yellow">Mission</p>
            <p className="mt-3 font-display text-xl leading-snug">
              To help businesses launch, build powerful brands, attract customers and scale revenue through strategy, marketing and
              intelligent growth systems.
            </p>
          </div>
          <div className="glass rounded-2xl p-7">
            <p className="text-sm font-semibold text-yellow">Vision</p>
            <p className="mt-3 font-display text-xl leading-snug">To be the growth partner businesses trust to turn marketing into measurable, sustainable growth.</p>
            <p className="mt-3 text-[13px] text-white/50">[Pending final approval]</p>
          </div>
        </div>
      </Section>

      <ApproachSection tone="light" />

      {/* METHODOLOGY */}
      <Section tone="white">
        <SectionHead
          label="Our methodology"
          title="Growth OS: five stages, one system."
          text="Every engagement runs on Growth OS, our method for turning business understanding into repeatable growth."
          aside={
            <Button href="/growth-framework/" variant="line">
              Explore Growth OS
            </Button>
          }
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {growthOS.map((s, n) => (
            <Reveal as="li" i={n} key={s.n}>
              <div className={`card card-hover group h-full p-6 ${n === growthOS.length - 1 ? "border-navy! bg-navy! bg-none! text-white" : ""}`}>
                <div className="flex items-center justify-between">
                  <IconTile icon={stageIcons[n]} tone={n === growthOS.length - 1 ? "orange" : "soft"} size="sm" />
                  <span className="text-sm font-bold text-orange-ink">{s.n}</span>
                </div>
                <h3 className={`mt-5 font-display text-lg font-bold uppercase ${n === growthOS.length - 1 ? "text-white" : "text-navy"}`}>{s.title}</h3>
                <p className={`mt-2 text-[14px] leading-relaxed ${n === growthOS.length - 1 ? "text-white/70" : "text-charcoal/65"}`}>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* TEAM */}
      <Section tone="light">
        <SectionHead label="Leadership & team" title="The people behind the work." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {demoTeam.map((m, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="relative aspect-[4/5]">
                <Image src={teamPhotos[i].src} alt={teamPhotos[i].alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="font-semibold text-navy">{m.name}</p>
                <p className="text-[14px] text-charcoal/60">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PARENT COMPANY */}
      <Section tone="white">
        <div className="card grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Our parent company</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">Part of {site.parent.name}</h2>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-charcoal/75">
            <p>
              {site.relationship} CINET focuses on AI, software development and technology solutions; ABWAYS focuses on business growth,
              branding, marketing and customer acquisition. Each brand has a clear focus, so clients always know who does what.
            </p>
            <p>
              CINET has operated since {site.parent.since}. That history belongs to our parent company. What ABWAYS gains from it is technology
              depth, particularly in AI and automation.
            </p>
            <a
              href={site.parent.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-orange-ink"
            >
              {site.parent.display} <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </Section>

      <WhySection />
      <CTASection />
    </>
  );
}
