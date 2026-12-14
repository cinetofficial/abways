import { ArrowRight } from "lucide-react";
import { Ambient, Button, Container, CTASection, Eyebrow, IconTile, Placeholder, Section, SectionHead } from "@/components/ui";
import { GrowthOSDiagram } from "@/components/growth-os";
import { Magnetic, Reveal } from "@/components/interactive";
import { TestimonialCarousel } from "@/components/testimonials";
import { CaseShowcase } from "@/components/case-showcase";
import { HeroGraphic } from "@/components/illustrations";
import { AuditCard, IndustryCard, InsightCard, ObjectiveCard, PillarCard } from "@/components/cards";
import { pillars } from "@/lib/services";
import { ApproachSection, WhySection } from "@/components/sections";
import { challenges, industries, insightDrafts, objectives } from "@/lib/content";
import { icons } from "@/lib/icons";
import { cta, site } from "@/lib/site";
import Link from "next/link";

const strip = ["Brand Strategy", "Digital Marketing", "Performance Marketing", "Growth Marketing", "AI-Powered Marketing"];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-navy pt-32 text-white sm:pt-36">
        <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
        <div className="glow absolute inset-0 -z-10" aria-hidden />
        <Ambient tone="dark" />
        <div className="absolute -bottom-44 -left-40 -z-10 size-[360px] rounded-full border-[40px] border-yellow/15" aria-hidden />
        <Container className="grid items-center gap-12 pb-16 lg:grid-cols-[1.1fr_1fr] lg:pb-20">
          <div>
            <Eyebrow light className="rise text-yellow!">
              {site.category}
            </Eyebrow>
            <h1 className="mt-6 font-display text-[2.9rem] font-bold uppercase leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:text-[5.2rem]">
              <span className="rise block [animation-delay:.05s]">Beyond marketing.</span>
              <span className="rise block text-orange [animation-delay:.18s]">Into business growth.</span>
            </h1>
            <p className="rise mt-7 font-display text-xl font-bold uppercase tracking-wide text-yellow [animation-delay:.3s]">{site.tagline}</p>
            <p className="rise mt-5 max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:.38s]">{site.description}</p>
            <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:.46s]">
              <Magnetic>
                <Button href={cta.primary.href}>{cta.primary.label}</Button>
              </Magnetic>
              <Button href="/services/" variant="ghost">
                Explore Our Services
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="glass rise rounded-[28px] p-4 [animation-delay:.2s] sm:p-6">
              <HeroGraphic />
            </div>
            <div className="glass rise absolute -left-4 top-[40%] hidden rounded-2xl px-4 py-3 [animation-delay:.9s] sm:block lg:-left-12">
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/55">Growth OS</p>
              <p className="font-display text-lg font-bold text-white">
                5 stages <span className="text-orange">·</span> 1 system
              </p>
            </div>
            <div className="glass rise absolute -bottom-5 right-6 hidden items-center gap-3 rounded-2xl px-4 py-3 [animation-delay:1.1s] sm:flex">
              <span className="grid size-9 place-items-center rounded-xl bg-orange font-display text-sm font-bold text-navy">5</span>
              <span className="text-[13px] leading-tight text-white/80">
                Service pillars,
                <br />
                one growth plan
              </span>
            </div>
          </div>
        </Container>

        {/* Capability strip */}
        <div className="glass relative overflow-hidden border-x-0 border-b-0 py-5" aria-label="Capabilities">
          <div className="marquee flex w-max gap-14 pr-14">
            {[...strip, ...strip, ...strip, ...strip].map((s, n) => (
              <span key={n} aria-hidden={n >= strip.length} className="eyebrow whitespace-nowrap text-white/80">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="relative isolate overflow-hidden bg-offwhite py-16 sm:py-20">
        <Ambient />
        <Container>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="h-sec text-navy sm:text-[40px]!">
              Built for businesses
              <br /> that want to grow.
            </h2>
            <p className="max-w-sm text-sm text-charcoal/60">Client logos appear here once permissions are confirmed. Each tile is an editable placeholder.</p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <li key={i} className="card grid h-24 place-items-center transition-colors hover:border-orange/50">
                <Placeholder label={`Client logo ${i + 1}`} />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm text-charcoal/60">Industries we work with</span>
            {industries.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}/`} className="chip transition-colors hover:border-orange hover:text-orange-ink">
                {i.title}
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-charcoal/60">
            Part of <span className="font-semibold text-navy">{site.parent.name}</span>, working in technology since {site.parent.since}.
          </p>
        </Container>
      </section>

      {/* CHALLENGE */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>The growth challenge</Eyebrow>
            <h2 className="h-sec mt-4 text-navy">
              Good businesses deserve <span className="mark">better growth.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/70">
              Growing a business takes more than running ads or posting on social media. It requires a connected strategy across
              brand, marketing, customer acquisition and revenue.
            </p>
            <div className="mt-8">
              <Button href={cta.secondary.href}>Let&apos;s Fix Your Growth Challenges</Button>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {challenges.map((c, n) => (
              <Reveal as="li" i={n} key={c.title}>
                <div className="card card-hover group h-full p-6">
                  <div className="flex items-start justify-between">
                    <IconTile icon={icons[c.icon]} tone="soft" size="sm" />
                    <span className="text-[12px] text-charcoal/40">Challenge {n + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-navy">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-charcoal/65">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* SERVICES */}
      <Section tone="light">
        <SectionHead
          label="Our services"
          title="Everything your business needs to grow."
          text="A connected set of growth capabilities designed to move your business forward."
          aside={
            <Button href="/services/" variant="line">
              View all services
            </Button>
          }
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, n) => (
            <Reveal as="li" i={n} key={p.id}>
              <PillarCard p={p} />
            </Reveal>
          ))}
          <Reveal as="li" i={5}>
            <AuditCard />
          </Reveal>
        </ul>
      </Section>

      {/* GROWTH OS */}
      <section className="band relative isolate overflow-hidden bg-navy text-white">
        <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
        <div className="glow absolute inset-0 -z-10" aria-hidden />
        <Ambient tone="dark" />
        <Container>
          <Eyebrow light>ABWAYS Growth OS</Eyebrow>
          <h2 className="h-sec mt-4 max-w-3xl">
            A smarter system for <span className="text-orange">business growth.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
            Growth doesn&apos;t happen by chance. It happens when the right strategy, marketing and systems work together.
          </p>
          <div className="mt-12">
            <GrowthOSDiagram />
          </div>
        </Container>
      </section>

      {/* SOLUTIONS BY OBJECTIVE */}
      <Section tone="white">
        <SectionHead
          label="Solutions by business objective"
          title="What does your business need right now?"
          text="Start from the outcome you want. We bring together the right capabilities to get you there."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {objectives.map((o, n) => (
            <Reveal as="li" i={n} key={o.label}>
              <ObjectiveCard o={o} />
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* INDUSTRIES */}
      <Section tone="light">
        <SectionHead
          label="Industries we serve"
          title="Growth strategies built around your industry."
          aside={
            <Button href="/industries/" variant="line">
              All industries
            </Button>
          }
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {industries.map((ind, n) => (
            <Reveal as="li" i={n} key={ind.slug} className={n < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <IndustryCard i={ind} large={n < 2} />
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* CASE STUDIES */}
      <Section tone="white">
        <SectionHead
          label="Featured case studies"
          title="Strategy in action. Growth in motion."
          text="Three editable showcase slots. Each tells the story from business challenge to verified result."
          aside={
            <Button href="/case-studies/" variant="line">
              Case studies
            </Button>
          }
        />
        <div className="mt-12">
          <CaseShowcase />
        </div>
      </Section>

      <ApproachSection />

      <WhySection />

      {/* TESTIMONIALS */}
      <Section tone="light">
        <Eyebrow>Testimonials</Eyebrow>
        <h2 className="h-sec mt-4 max-w-3xl text-navy">Don&apos;t just take our word for it.</h2>
        <div className="mt-4">
          <TestimonialCarousel />
        </div>
      </Section>

      {/* INSIGHTS */}
      <Section tone="white">
        <SectionHead
          label="Insights & resources"
          title="Ideas that move businesses forward."
          aside={<p className="max-w-xs text-sm text-charcoal/55">Sample article titles shown. Final articles, dates and authors are to be supplied.</p>}
        />
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {insightDrafts.map((a, n) => (
            <Reveal as="li" i={n} key={a.title}>
              <InsightCard n={n} {...a} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-12">
          <Link href="/insights/" className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-orange-ink">
            All insights <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
