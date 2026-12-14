import type { Metadata } from "next";
import { PageHero, Placeholder, Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy/" } };

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Privacy Policy" }]} title="Privacy Policy" />
      <Section tone="white">
        <div className="max-w-3xl space-y-5 text-charcoal/80">
          <Placeholder label="Legal text pending review" />
          <p>
            This page will contain the {site.name} privacy policy, describing how enquiry information submitted through this website
            is collected, used, stored and protected by {site.parent.name}.
          </p>
          <p>The final policy must be supplied or approved by the ABWAYS / CINET legal team before launch.</p>
        </div>
      </Section>
    </>
  );
}
