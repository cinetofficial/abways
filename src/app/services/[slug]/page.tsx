import Link from "next/link";
import Image from "next/image";
import { strategyPhoto } from "@/lib/images";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TriangleAlert, TrendingUp } from "lucide-react";
import { Button, CheckList, CTASection, Eyebrow, FAQList, IconTile, PageHero, Section, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { ApproachSection } from "@/components/sections";
import { icons } from "@/lib/icons";
import { ServiceLinkGrid } from "@/components/cards";
import { getPillar, getService, services, servicesForPillar } from "@/lib/services";
import { cta } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.metaTitle, description: s.metaDescription, alternates: { canonical: `/services/${s.slug}/` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const pillar = getPillar(s.pillar)!;
  const related = servicesForPillar(pillar.id).filter((x) => x.slug !== s.slug).map((x) => x.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.metaDescription,
    provider: { "@type": "Organization", name: "ABWAYS" },
    areaServed: "IN",
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services/" }, { label: s.title }]}
        eyebrow={s.title}
        title={s.heroHeadline}
        text={s.heroText}
      >
        <Button href={cta.primary.href}>{cta.primary.label}</Button>
        <Button href={cta.secondary.href} variant="ghost">
          {cta.secondary.label}
        </Button>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{pillar.title}</Eyebrow>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug text-navy sm:text-3xl">{s.intro}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-charcoal/60">Problems we solve</h2>
            <ul className="mt-4 grid gap-3">
              {s.problems.map((pr, n) => (
                <Reveal as="li" i={n} key={pr}>
                  <div className="card flex items-center gap-4 px-5 py-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-orange/12 text-orange-ink">
                      <TriangleAlert className="size-4" aria-hidden />
                    </span>
                    <span className="font-medium text-navy">{pr}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <SectionHead label="What we do" title="Capabilities." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {s.capabilities.map((c, n) => (
            <Reveal as="li" i={n} key={c.title}>
              <div className="card card-hover group h-full p-7">
                <div className="flex items-start justify-between">
                  <IconTile icon={icons[pillar.icon]} size="sm" />
                  <span className="font-display text-3xl font-bold text-navy/10">0{n + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-navy">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/70">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="dark">
        <div className="glow absolute inset-0 -z-10" aria-hidden />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass rounded-2xl p-8">
            <Eyebrow light>Deliverables</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold">What you receive</h2>
            <div className="mt-7">
              <CheckList items={s.deliverables} light />
            </div>
          </div>
          <div className="glass rounded-2xl p-8">
            <Eyebrow light>Expected outcomes</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold">What changes</h2>
            <ul className="mt-7 space-y-3">
              {s.outcomes.map((o) => (
                <li key={o} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 font-display text-lg font-semibold text-yellow">
                  <TrendingUp className="size-5 shrink-0 text-orange" aria-hidden />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <ApproachSection tone="light" />

      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-navy">Frequently asked questions</h2>
            <div className="mt-8">
              <FAQList faqs={s.faqs} />
            </div>
          </div>
          <div className="space-y-10">
            <div>
              <h2 className="text-sm font-semibold text-charcoal/60">Relevant case studies</h2>
              <Link href="/case-studies/" className="group relative mt-4 block aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={strategyPhoto.src} alt={strategyPhoto.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" aria-hidden />
                <span className="absolute inset-x-4 bottom-4 flex items-center justify-between text-[14px] font-semibold text-white">Explore our case studies <span aria-hidden>→</span></span>
              </Link>
            </div>
            {related.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-charcoal/60">Related services</h2>
                <div className="mt-4">
                  <ServiceLinkGrid slugs={related} single />
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>

      <CTASection title={`Let's talk about ${s.title.toLowerCase()}.`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
