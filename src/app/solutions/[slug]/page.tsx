import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TriangleAlert, TrendingUp } from "lucide-react";
import { Button, CTASection, Eyebrow, IconTile, PageHero, Section, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { ServiceLinkGrid } from "@/components/cards";
import { getSolution, solutions } from "@/lib/content";
import { cta } from "@/lib/site";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return { title: s.title, description: `${s.forWhom} ${s.summary}`, alternates: { canonical: `/solutions/${s.slug}/` } };
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();

  return (
    <>
      <PageHero crumbs={[{ label: "Solutions", href: "/solutions/" }, { label: s.title }]} eyebrow={s.forWhom} title={s.title} text={s.summary}>
        <Button href={`/contact/?type=project&solution=${s.slug}`}>Enquire about this solution</Button>
        <Button href={cta.secondary.href} variant="ghost">
          {cta.secondary.label}
        </Button>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>The problem</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-navy">Business challenges</h2>
            <ul className="mt-8 grid gap-3">
              {s.challenges.map((c, n) => (
                <Reveal as="li" i={n} key={c}>
                  <div className="card flex items-center gap-4 px-5 py-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-orange/12 text-orange-ink">
                      <TriangleAlert className="size-4" aria-hidden />
                    </span>
                    <span className="font-medium text-navy">{c}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>How ABWAYS helps</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-navy">Included services</h2>
            <div className="mt-8">
              <ServiceLinkGrid slugs={s.services} single />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <Eyebrow light>How we deliver</Eyebrow>
        <h2 className="h-sec mt-4">
          Four steps. <span className="text-orange">One system.</span>
        </h2>
        <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.process.map((p, i) => (
            <Reveal as="li" i={i} key={p.title}>
              <div className="glass h-full rounded-2xl p-6">
                <span className={`grid size-10 place-items-center rounded-lg text-sm font-bold ${i === s.process.length - 1 ? "bg-orange text-navy" : "bg-white/10 text-yellow"}`}>
                  0{i + 1}
                </span>
                <h3 className="mt-5 text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 text-white/70">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="light">
        <SectionHead label="Expected outcomes" title="What changes for your business." />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {s.outcomes.map((o, n) => (
            <Reveal as="li" i={n} key={o}>
              <div className="card card-hover group h-full p-7">
                <IconTile icon={TrendingUp} tone={n === 0 ? "orange" : "dark"} size="sm" />
                <p className="mt-5 font-display text-xl font-bold leading-snug text-navy">{o}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 text-sm text-charcoal/60">Scope and investment are tailored to each business after discovery.</p>
      </Section>

      <CTASection title={`Ready to build your ${s.title.toLowerCase()}?`} />
    </>
  );
}
