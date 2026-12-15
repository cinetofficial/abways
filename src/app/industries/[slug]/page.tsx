import Link from "next/link";
import Image from "next/image";
import { industryPhotos } from "@/lib/images";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, TriangleAlert } from "lucide-react";
import { Button, CheckList, CTASection, Eyebrow, FAQList, PageHero, Section, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { ServiceLinkGrid } from "@/components/cards";
import { getIndustry, industries } from "@/lib/content";
import { cta } from "@/lib/site";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const i = getIndustry(slug);
  if (!i) return {};
  return { title: `${i.title} Marketing & Growth Solutions`, description: i.intro, alternates: { canonical: `/industries/${i.slug}/` } };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const i = getIndustry(slug);
  if (!i) notFound();

  return (
    <>
      <PageHero crumbs={[{ label: "Industries", href: "/industries/" }, { label: i.title }]} eyebrow={i.title} title={i.heroHeadline} text={i.intro}>
        <Button href={cta.primary.href}>{cta.primary.label}</Button>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-8">
            <Eyebrow>The challenges</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold text-navy">What holds growth back</h2>
            <ul className="mt-7 space-y-3">
              {i.challenges.map((c) => (
                <li key={c} className="flex items-center gap-3 text-charcoal/85">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-orange/12 text-orange-ink">
                    <TriangleAlert className="size-4" aria-hidden />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-8">
            <Eyebrow>The opportunities</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold text-navy">Where we see room to grow</h2>
            <div className="mt-7">
              <CheckList items={i.opportunities} />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <div className="glow absolute inset-0 -z-10" aria-hidden />
        <SectionHead light label="ABWAYS solutions" title={`How we help ${i.title.toLowerCase()} businesses grow.`} />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {i.solutions.map((s, n) => (
            <Reveal as="li" i={n} key={s}>
              <div className="glass flex h-full items-center gap-3 rounded-xl px-5 py-4 text-white/90">
                <Check className="size-4 shrink-0 text-yellow" strokeWidth={3} aria-hidden />
                {s}
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="light">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>Use cases</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-navy">Growth plays we run</h2>
            <ul className="mt-8 grid gap-4">
              {i.useCases.map((u, n) => (
                <Reveal as="li" i={n} key={u.title}>
                  <div className="card card-hover group flex gap-5 p-6">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy font-display font-bold text-orange">0{n + 1}</span>
                    <div>
                      <h3 className="text-xl font-bold text-navy">{u.title}</h3>
                      <p className="mt-1 text-charcoal/70">{u.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="space-y-10">
            <div>
              <h2 className="text-sm font-semibold text-charcoal/60">Relevant services</h2>
              <div className="mt-4">
                <ServiceLinkGrid slugs={i.services} single />
              </div>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-charcoal/60">Case studies</h2>
              <Link href="/case-studies/" className="group relative mt-4 block aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={industryPhotos[i.slug].src} alt={industryPhotos[i.slug].alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" aria-hidden />
                <span className="absolute inset-x-4 bottom-4 flex items-center justify-between text-[14px] font-semibold text-white">Explore our case studies <span aria-hidden>→</span></span>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-navy">Frequently asked questions</h2>
          </div>
          <FAQList faqs={i.faqs} />
        </div>
      </Section>

      <CTASection title={`Let's grow your ${i.title.toLowerCase()} business.`} />
    </>
  );
}
