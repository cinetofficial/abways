import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar } from "lucide-react";
import { IconTile } from "./ui";
import { IndustryArt, InsightArt } from "./illustrations";
import { pillars, services, type Pillar } from "@/lib/services";
import { caseStudySlots, type Industry } from "@/lib/content";
import { icons, industryIcons } from "@/lib/icons";
import { cta } from "@/lib/site";

export const pillarHref = (p: Pillar) => `/services/${services.find((s) => s.pillar === p.id)!.slug}/`;

/** Service pillar card — turns navy on hover. */
export function PillarCard({ p }: { p: Pillar }) {
  const Icon = icons[p.icon];
  return (
    <Link
      href={pillarHref(p)}
      className="card card-hover group relative flex h-full flex-col overflow-hidden p-7 hover:border-navy hover:bg-navy hover:bg-none hover:text-white"
    >
      <div className="flex items-start justify-between">
        <span className="grid size-[68px] place-items-center rounded-[14px] bg-navy text-orange transition-all duration-300 group-hover:-rotate-6 group-hover:bg-orange group-hover:text-navy">
          <Icon className="size-7" aria-hidden />
        </span>
        <span className="font-display text-5xl font-bold text-navy/10 transition-colors duration-300 group-hover:text-white/15">{p.number}</span>
      </div>
      <h3 className="mt-6 text-xl font-bold text-navy transition-colors group-hover:text-white">{p.title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-charcoal/70 transition-colors group-hover:text-white/70">{p.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {p.offerings.map((o) => (
          <li
            key={o}
            className="rounded-md bg-offwhite px-2.5 py-1 text-[12.5px] font-medium text-charcoal/80 transition-colors group-hover:bg-white/10 group-hover:text-white/85"
          >
            {o}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-navy transition-colors group-hover:text-yellow">
        <span className="border-b-2 border-orange pb-0.5">Explore service</span>
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

/** Orange prompt card closing the services grid. */
export function AuditCard() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-orange p-7 text-navy">
      <h3 className="font-display text-2xl font-bold leading-tight">Not sure which capability you need first?</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-navy/80">A Business Growth Audit maps your gaps and tells you where to start.</p>
      <div className="relative z-10 mt-auto pt-10">
        <Link href={cta.secondary.href} className="btn btn-dark group/btn">
          Request an Audit
          <ArrowRight className="size-[18px] transition-transform group-hover/btn:translate-x-1" aria-hidden />
        </Link>
      </div>
      <span className="absolute bottom-0 right-14 h-16 w-8 bg-yellow" aria-hidden />
      <span className="absolute bottom-0 right-4 h-28 w-8 bg-navy" aria-hidden />
    </div>
  );
}

/** Industry card with abstract illustration. */
export function IndustryCard({ i, large = false }: { i: Industry; large?: boolean }) {
  const Icon = industryIcons[i.slug];
  return (
    <Link href={`/industries/${i.slug}/`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className={`overflow-hidden ${large ? "aspect-[2/1]" : "aspect-[17/8]"}`}>
        <IndustryArt slug={i.slug} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="flex items-center gap-2.5 text-lg font-bold text-navy">
          {Icon && <Icon className="size-5 text-orange" aria-hidden />}
          {i.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-charcoal/70">{i.short}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-navy group-hover:text-orange-ink">
          See growth plays <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

/** Objective card: the problem and how ABWAYS helps. */
export function ObjectiveCard({
  o,
}: {
  o: { icon: string; label: string; problem: string; help: string; solution: string };
}) {
  const Icon = icons[o.icon];
  return (
    <Link href={`/solutions/${o.solution}/`} className="card card-hover group flex h-full flex-col p-7">
      <div className="flex items-start justify-between">
        <IconTile icon={Icon} tone="soft" />
        <ArrowUpRight
          className="size-5 text-charcoal/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange"
          aria-hidden
        />
      </div>
      <h3 className="mt-6 text-lg font-bold text-navy">{o.label}</h3>
      <p className="mt-4 text-[13px] font-medium text-charcoal/50">The problem</p>
      <p className="mt-1 text-[15px] leading-relaxed text-charcoal/75">{o.problem}</p>
      <p className="mt-4 text-[13px] font-semibold text-orange-ink">How ABWAYS helps</p>
      <p className="mt-1 text-[15px] leading-relaxed text-charcoal/75">{o.help}</p>
    </Link>
  );
}

export function CaseStudyPlaceholderCard({ slot, index }: { slot: (typeof caseStudySlots)[number]; index: number }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="hatch-dark relative grid aspect-[16/10] place-items-center">
        <span className="absolute left-4 top-4 rounded-md bg-yellow px-2 py-1 text-[12px] font-semibold text-navy">{slot.industry}</span>
        <span className="text-[13px] text-white/60">Project image or campaign visual</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="flex items-center gap-2 text-xl font-bold text-navy">
          Client name {index + 1}
          <span className="rounded bg-orange/15 px-1.5 py-0.5 text-[11px] font-semibold text-orange-ink">Placeholder</span>
        </h3>
        <dl className="mt-4 space-y-2 text-[14px]">
          {[
            ["Challenge", "To be supplied"],
            ["Strategy", "To be supplied"],
            ["Results", "Verified, client-approved figures only"],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-3">
              <dt className="w-20 shrink-0 font-semibold text-navy">{k}</dt>
              <dd className="todo">[{v}]</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 flex flex-wrap gap-2">
          {slot.services.map((s) => (
            <li key={s} className="rounded-md bg-offwhite px-2.5 py-1 text-[12.5px] font-medium text-charcoal/80">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function InsightCard({ category, title, n }: { category: string; title: string; text?: string; n: number }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="aspect-[5/3] overflow-hidden rounded-2xl">
        <div className="h-full transition-transform duration-700 ease-out group-hover:scale-105">
          <InsightArt i={n} />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px]">
        <span className="rounded-md bg-yellow/40 px-2 py-1 font-semibold text-navy">{category}</span>
        <span className="inline-flex items-center gap-1.5 text-charcoal/55">
          <Calendar className="size-3.5" aria-hidden /> Publish date TBC
        </span>
      </div>
      <h3 className="mt-3 text-xl font-bold leading-snug text-navy">{title}</h3>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-charcoal/60">
        Read article (coming soon) <ArrowRight className="size-4" aria-hidden />
      </span>
    </article>
  );
}

// Back-compat alias for list layouts.
export function InsightRow(props: { category: string; title: string; text: string; n: number }) {
  return <InsightCard {...props} />;
}

export function ServiceLinkGrid({ slugs, single = false }: { slugs: string[]; single?: boolean }) {
  return (
    <ul className={`grid gap-4 ${single ? "" : "sm:grid-cols-2"}`}>
      {slugs.map((slug) => {
        const s = services.find((x) => x.slug === slug)!;
        const p = pillars.find((x) => x.id === s.pillar)!;
        const Icon = icons[p.icon];
        return (
          <li key={slug}>
            <Link href={`/services/${slug}/`} className="card card-hover group flex h-full items-center gap-4 p-5">
              <IconTile icon={Icon} size="sm" />
              <span className="flex-1">
                <span className="block font-display text-[17px] font-bold text-navy">{s.title}</span>
                <span className="mt-0.5 block text-[13px] text-charcoal/55">{p.title}</span>
              </span>
              <ArrowUpRight className="size-5 text-charcoal/30 transition-colors group-hover:text-orange" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

