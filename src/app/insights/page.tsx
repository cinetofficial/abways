import type { Metadata } from "next";
import { CTASection, PageHero, Section } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { InsightCard } from "@/components/cards";
import { insightCategories, insightDrafts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights — Business Growth, Branding, Marketing & AI",
  description: "Experience-led ideas on business growth, branding, digital and performance marketing, lead generation and AI in marketing.",
  alternates: { canonical: "/insights/" },
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Insights" }]}
        eyebrow="Insights & resources"
        title="Ideas that move. Businesses forward."
        text="Practical thinking on growth, brand and marketing, drawn from real work."
      />
      <Section tone="white">
        <ul className="flex flex-wrap gap-2" aria-label="Categories">
          <li className="chip border-orange! bg-orange! font-semibold text-navy!">All</li>
          {insightCategories.map((c) => (
            <li key={c} className="chip">
              {c}
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {insightDrafts.map((a, n) => (
            <Reveal as="li" i={n} key={a.title}>
              <InsightCard n={n} {...a} />
            </Reveal>
          ))}
        </ul>
        <p className="mt-12 text-sm text-charcoal/60">Sample article titles shown. Final articles, dates and authors are to be supplied through the CMS.</p>
      </Section>
      <CTASection />
    </>
  );
}
