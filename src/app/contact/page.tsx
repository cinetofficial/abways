import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { IconTile, PageHero, Placeholder, Section } from "@/components/ui";
import { ContactForm } from "./contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Request a Business Growth Audit",
  description:
    "Book a growth strategy call, request a business growth audit or send a project enquiry to ABWAYS, the Business Growth Agency.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const details = [
    ["Email", "info@cinet.in", Mail],
    ["Phone", "+91 97780 60211", Phone],
    ["Office", "622, Behera Sahi, Near Golap Resort, infront of Kanchanvilla Apartment, Nayapalli, Bhubaneswar - 751012", MapPin],
    ["Hours", "9.30AM - 6.30PM", Clock],
  ] as const;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Business growth audit"
        title="Let's find your next growth opportunity."
        text="Tell us about your business. We'll review it and come back with clear next steps: a strategy call, a growth audit or a project proposal."
      />
      <Section tone="light">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="card p-6 sm:p-10">
            <Suspense fallback={<div className="h-[720px]" />}>
              <ContactForm />
            </Suspense>
          </div>
          <aside className="space-y-6">
            <div className="card p-7">
              <h2 className="font-display text-lg font-bold text-navy">Contact details</h2>
              <dl className="mt-5 space-y-4">
                {details.map(([k, v, Icon]) => (
                  <div key={k} className="flex gap-3">
                    <IconTile icon={Icon} tone="soft" size="sm" />
                    <div>
                      <dt className="text-[13px] text-charcoal/55">{k}</dt>
                      <dd>
                        <Placeholder label={`${v} to be provided`} />
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
              <ul className="mt-6 flex flex-wrap gap-2">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="chip transition-colors hover:border-orange hover:text-orange-ink">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative isolate overflow-hidden rounded-2xl bg-navy p-7 text-white">
              <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
              <h2 className="font-display text-lg font-bold">What happens next</h2>
              <ol className="mt-5 space-y-4">
                {["We review your business and goals.", "We set up a growth strategy conversation.", "You get clear recommendations and next steps."].map((t, i) => (
                  <li key={t} className="flex gap-3 text-[15px]">
                    <span className={`grid size-8 shrink-0 place-items-center rounded-lg text-[12px] font-bold ${i === 2 ? "bg-orange text-navy" : "bg-white/10 text-yellow"}`}>0{i + 1}</span>
                    <span className="pt-1 text-white/80">{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
