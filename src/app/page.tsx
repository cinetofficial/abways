import { ArrowRight } from "lucide-react";
import { Ambient, Button, Container, CTASection, Eyebrow, IconTile, Section, SectionHead } from "@/components/ui";
import { GrowthOSDiagram } from "@/components/growth-os";
import { Magnetic, Reveal } from "@/components/interactive";
import { TestimonialCarousel } from "@/components/testimonials";
import { CaseShowcase } from "@/components/case-showcase";
import Image from "next/image";
import { industryPhotos } from "@/lib/images";
import { HeroVisual } from "@/components/hero-visual";
import { PrismCarousel } from "@/components/prism-carousel";
import { SilkHeadline } from "@/components/silk-headline";
import GlowCursor from "@/components/GlowCursor/GlowCursor";
import { AuditCard, InsightCard, ObjectiveCard, PillarCard } from "@/components/cards";
import { pillars } from "@/lib/services";
import { ApproachSection, WhySection } from "@/components/sections";
import { TrustSection } from "@/components/trust-section";
import { challenges, industries, insightDrafts, objectives } from "@/lib/content";
import { icons, industryIcons } from "@/lib/icons";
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
        {/* Cursor light trail: fresh yellow cooling to orange, under the content */}
        <GlowCursor
          color="#FFC928"
          secondaryColor="#FF762E"
          intensity={1.2}
          trailWidth={3}
          linger={1.4}
          glow={1.2}
          clickBurst
          theme="dark"
          quality="medium"
          className="pointer-events-none absolute! inset-0 -z-[5]"
        />
        <div className="absolute -bottom-44 -left-40 -z-10 size-[360px] rounded-full border-[40px] border-yellow/15" aria-hidden />
        <Container className="grid items-center gap-10 pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-20">
          <div>
            <Eyebrow light className="rise text-yellow!">
              {site.category}
            </Eyebrow>
            <SilkHeadline
              className="mt-6 font-display text-[2.9rem] font-bold uppercase leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:text-[5.2rem]"
              lines={[
                { text: "Beyond marketing.", delay: ".05s" },
                { text: "Into business growth.", className: "text-orange", delay: ".18s" },
              ]}
            />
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
          <div className="relative order-first mx-auto w-full max-w-[560px] lg:order-none">
            <div className="glass rise rounded-[28px] p-5 [animation-delay:.2s] sm:p-7">
              <HeroVisual />
            </div>
            <div className="glass rise absolute -top-6 right-8 hidden items-center gap-3 rounded-2xl bg-navy/60 px-4 py-3 [animation-delay:1.1s] sm:flex">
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
      <TrustSection />

      {/* CHALLENGE */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>The growth challenge</Eyebrow>
            <h2 className="h-sec mt-4 text-navy">
              Good businesses deserve <span className="text-grad">better growth</span><span className="text-orange">.</span>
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
                  <IconTile icon={icons[c.icon]} tone={(["dark", "orange", "soft"] as const)[n % 3]} />
                  <p className={`mt-5 text-[11.5px] font-bold uppercase tracking-[0.18em] ${["text-navy", "text-orange-ink", "text-[#9a6b00]"][n % 3]}`}>
                    Challenge 0{n + 1}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-navy">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-charcoal/65">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* SERVICES */}
      <Section tone="light" cubes>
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
            A smarter system for <span className="text-grad">business growth</span><span className="text-orange">.</span>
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
              <ObjectiveCard o={o} n={n} />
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
        <div className="mt-14">
          <PrismCarousel
            label="Industries we serve"
            items={industries.map((ind) => {
              const Icon = industryIcons[ind.slug];
              return {
                key: ind.slug,
                href: `/industries/${ind.slug}/`,
                title: ind.title,
                text: ind.short,
                cta: "See growth plays",
                art: (
                  <Image
                    src={industryPhotos[ind.slug].src}
                    alt={industryPhotos[ind.slug].alt}
                    fill
                    sizes="(min-width: 640px) 540px, 78vw"
                    className="object-cover"
                  />
                ),
                icon: Icon ? <Icon className="size-5 text-orange" aria-hidden /> : null,
              };
            })}
          />
        </div>
      </Section>

      {/* CASE STUDIES */}
      <Section tone="white">
        <SectionHead
          label="Featured case studies"
          title="Strategy in action. Growth in motion."
          text="Growth stories told from the business challenge, through the strategy, to the outcome."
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
      <Section tone="light" cubes>
        <Eyebrow>Testimonials</Eyebrow>
        <h2 className="h-sec mt-5 max-w-3xl text-navy">
          Don&apos;t just take our <span className="text-grad">word for it</span><span className="text-orange">.</span>
        </h2>
        <div className="mt-4">
          <TestimonialCarousel />
        </div>
      </Section>

      {/* INSIGHTS */}
      <Section tone="white">
        <SectionHead
          label="Insights & resources"
          title="Ideas that move businesses forward."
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
