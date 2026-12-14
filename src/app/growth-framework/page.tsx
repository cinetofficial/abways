import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Button, Container, CTASection, Eyebrow, IconTile, PageHero, Section, SectionHead } from "@/components/ui";
import { GrowthOSDiagram } from "@/components/growth-os";
import { Reveal } from "@/components/interactive";
import { growthOS } from "@/lib/services";
import { stageIcons } from "@/lib/icons";
import { cta } from "@/lib/site";

export const metadata: Metadata = {
  title: "ABWAYS Growth OS — Our Growth Framework",
  description:
    "The ABWAYS Growth OS: a five-stage system — Discover, Position, Attract, Convert, Scale — for sustainable business growth.",
  alternates: { canonical: "/growth-framework/" },
};

export default function GrowthFrameworkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Growth OS" }]}
        eyebrow="ABWAYS Growth OS"
        title="Growth doesn't happen by chance. It runs on a system."
        text="Growth is not a collection of disconnected marketing activities. It is a structured process built around strategy, customer acquisition, conversion and continuous improvement."
      >
        <Button href={cta.primary.href}>{cta.primary.label}</Button>
      </PageHero>

      <section className="band relative isolate overflow-hidden bg-navy text-white">
        <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
        <Container>
          <Eyebrow light>Interactive</Eyebrow>
          <h2 className="h-sec mt-4">
            Five stages. <span className="text-orange">One system.</span>
          </h2>
          <div className="mt-12">
            <GrowthOSDiagram showLink={false} />
          </div>
        </Container>
      </section>

      <Section tone="light">
        <SectionHead
          label="Stage by stage"
          title="What happens inside each stage."
          text="Every engagement follows the same five stages, from first conversation to execution."
        />
        <ol className="mt-14 space-y-5">
          {growthOS.map((s, n) => (
            <Reveal as="li" i={0} key={s.n}>
              <article className="card card-hover group grid gap-8 p-7 sm:p-9 lg:grid-cols-[1fr_1.2fr_1fr]">
                <div>
                  <div className="flex items-center gap-4">
                    <IconTile icon={stageIcons[n]} tone={n === growthOS.length - 1 ? "orange" : "dark"} />
                    <span className="text-sm font-bold text-orange-ink">Stage {s.n}</span>
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-bold uppercase text-navy">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-charcoal/70">{s.text}</p>
                </div>
                <div>
                  <p className="text-sm text-charcoal/55">Questions we answer</p>
                  <ul className="mt-3 space-y-2.5">
                    {s.questions.map((q) => (
                      <li key={q} className="border-l-2 border-orange pl-3 text-[15px] font-medium text-navy">
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm text-charcoal/55">What you get</p>
                  <ul className="mt-3 space-y-2.5">
                    {s.get.map((g) => (
                      <li key={g} className="flex gap-2.5 text-[15px] text-charcoal/85">
                        <Check className="mt-0.5 size-4 shrink-0 text-orange" strokeWidth={3} aria-hidden />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </Section>

      <CTASection title="Put the Growth OS to work for your business." />
    </>
  );
}
