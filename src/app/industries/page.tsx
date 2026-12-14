import type { Metadata } from "next";
import { CTASection, PageHero, Section, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { IndustryCard } from "@/components/cards";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries — Real Estate, Education, MSME, D2C & Professional Services",
  description: "Growth strategies built around your industry: real estate, education, MSME & manufacturing, D2C & e-commerce and professional services.",
  alternates: { canonical: "/industries/" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries" }]}
        eyebrow="Industries we serve"
        title="Every industry grows differently. Our strategy follows yours."
        text="Every industry has its own buying journey, competition and growth levers. Our strategies are built around them."
      />
      <Section tone="light">
        <SectionHead label="Industries" title="Growth strategies built around your industry." />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {industries.map((ind, n) => (
            <Reveal as="li" i={n} key={ind.slug} className={n < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <IndustryCard i={ind} large={n < 2} />
            </Reveal>
          ))}
        </ul>
      </Section>
      <CTASection />
    </>
  );
}
