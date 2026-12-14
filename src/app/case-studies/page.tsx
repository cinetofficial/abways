import type { Metadata } from "next";
import { CTASection, Eyebrow, PageHero, Section, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { CaseShowcase } from "@/components/case-showcase";
import { TestimonialCarousel } from "@/components/testimonials";

export const metadata: Metadata = {
  title: "Case Studies — Client Projects & Growth Stories",
  description: "ABWAYS client projects, campaign results and growth stories, published only with client approval.",
  alternates: { canonical: "/case-studies/" },
};

const template = [
  "Client overview",
  "Industry",
  "Business challenge",
  "Growth objectives",
  "Strategy developed",
  "Campaign execution",
  "Services delivered",
  "Results and measurable impact",
  "Client testimonial",
  "Related services",
];

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Case Studies" }]}
        eyebrow="Featured case studies"
        title="Strategy in action. Growth in motion."
        text="Client projects, campaign results and growth stories. Every figure we publish is genuine and approved by the client."
      />

      <Section tone="white">
        <SectionHead
          label="Showcase"
          title="From business challenge to verified result."
          text="Three editable showcase slots. Each tells the story from business challenge to verified result."
        />
        <div className="mt-12">
          <CaseShowcase />
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow light>The format</Eyebrow>
            <h2 className="h-sec mt-4">
              What every case study <span className="text-orange">covers.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-white/70">One format for every story, from the original challenge through to verified results.</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {template.map((t, i) => (
              <Reveal as="li" i={i % 4} key={t}>
                <div className="glass flex items-center gap-4 rounded-xl px-5 py-4">
                  <span className="grid size-8 place-items-center rounded-lg bg-orange text-[12px] font-bold text-navy">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-medium text-white">{t}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="light">
        <Eyebrow>Testimonials</Eyebrow>
        <h2 className="h-sec mt-4 max-w-3xl text-navy">Don&apos;t just take our word for it.</h2>
        <div className="mt-4">
          <TestimonialCarousel />
        </div>
      </Section>

      <CTASection title="Let's write your growth story." />
    </>
  );
}
