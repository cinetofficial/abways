import type { Metadata } from "next";
import { PageHero, Placeholder, Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms/" } };

export default function TermsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Terms & Conditions" }]} title="Terms & Conditions" />
      <Section tone="white">
        <div className="max-w-3xl space-y-5 text-charcoal/80">
          <Placeholder label="Legal text pending review" />
          <p>This page will contain the terms and conditions governing use of the {site.name} website.</p>
          <p>The final terms must be supplied or approved by the ABWAYS / CINET legal team before launch.</p>
        </div>
      </Section>
    </>
  );
}
