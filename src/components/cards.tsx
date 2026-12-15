import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calendar, SearchCheck } from "lucide-react";
import { IconTile } from "./ui";
import { pillars, services, type Pillar } from "@/lib/services";
import { caseStudySlots, type Industry } from "@/lib/content";
import { icons, industryIcons } from "@/lib/icons";
import { cta } from "@/lib/site";
import { casePhotos, industryPhotos, insightPhotos } from "@/lib/images";
import { demoCases } from "@/lib/demo";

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
        <span className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-navy to-navy-3 text-yellow shadow-[0_10px_22px_-10px_rgb(21_23_45/0.6)] transition-all duration-300 group-hover:-rotate-6 group-hover:from-orange group-hover:to-[#ff9a5c] group-hover:text-white">
          <Icon className="size-6" aria-hidden />
        </span>
        <span className="grid size-10 place-items-center rounded-full border border-navy/10 bg-white/70 text-charcoal/50 transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-navy">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
      <p className="mt-6 text-[11.5px] font-bold uppercase tracking-[0.18em] text-orange-ink transition-colors group-hover:text-orange">Pillar {p.number}</p>
      <h3 className="mt-1.5 font-display text-xl font-bold text-navy transition-colors group-hover:text-white">{p.title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-charcoal/70 transition-colors group-hover:text-white/70">{p.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {p.offerings.map((o) => (
          <li
            key={o}
            className="rounded-full border border-navy/8 bg-white/70 px-3 py-1 text-[12.5px] font-medium text-charcoal/80 transition-colors group-hover:border-white/10 group-hover:bg-white/10 group-hover:text-white/85"
          >
            {o}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-navy transition-colors group-hover:text-yellow">
        <span className="border-b-2 border-orange pb-0.5">Explore service</span>
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

/** Orange prompt card closing the services grid. */
export function AuditCard() {
  return (
    <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[22px] bg-navy p-7 text-white shadow-[0_36px_70px_-32px_rgb(21_23_45/0.75)] ring-1 ring-white/10">
      <span className="grid-lines absolute inset-0 -z-10 opacity-60" aria-hidden />
      <span className="absolute -right-16 -top-16 -z-10 size-60 rounded-full bg-orange/35 blur-3xl" aria-hidden />
      <span className="absolute -bottom-20 -left-10 -z-10 size-48 rounded-full bg-yellow/15 blur-3xl" aria-hidden />
      <span className="absolute -bottom-16 -right-16 -z-10 size-48 rounded-full border-[26px] border-orange/80" aria-hidden />
      <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-orange to-[#ff9a5c] text-navy shadow-[0_12px_28px_-10px_rgb(255_118_46/0.8)]">
        <SearchCheck className="size-6" aria-hidden />
      </span>
      <p className="mt-6 text-[11.5px] font-bold uppercase tracking-[0.18em] text-orange">Free audit</p>
      <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight">Not sure which capability you need first?</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-white/70">A Business Growth Audit maps your gaps and tells you where to start.</p>
      <div className="relative z-10 mt-auto pt-10">
        <Link href={cta.secondary.href} className="btn btn-primary group/btn">
          Request an Audit
          <ArrowRight className="size-[18px] transition-transform group-hover/btn:translate-x-1" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

/** Industry card with abstract illustration. */
export function IndustryCard({ i, large = false }: { i: Industry; large?: boolean }) {
  const Icon = industryIcons[i.slug];
  return (
    <Link href={`/industries/${i.slug}/`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className={`relative overflow-hidden ${large ? "aspect-[2/1]" : "aspect-[17/8]"}`}>
        <Image
          src={industryPhotos[i.slug].src}
          alt={industryPhotos[i.slug].alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" aria-hidden />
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
  n = 0,
}: {
  o: { icon: string; label: string; problem: string; help: string; solution: string };
  n?: number;
}) {
  const Icon = icons[o.icon];
  return (
    <Link href={`/solutions/${o.solution}/`} className="card card-hover group flex h-full flex-col p-7">
      <div className="flex items-start justify-between">
        <IconTile icon={Icon} tone={(["dark", "orange", "soft"] as const)[n % 3]} />
        <span className="grid size-9 place-items-center rounded-full border border-navy/10 bg-white/70 text-charcoal/50 transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-white">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
      <h3 className="mt-6 font-display text-lg font-bold text-navy">{o.label}</h3>
      <p className="mt-4 text-[13px] font-medium text-charcoal/50">The problem</p>
      <p className="mt-1 text-[15px] leading-relaxed text-charcoal/75">{o.problem}</p>
      <p className="mt-4 text-[13px] font-semibold text-orange-ink">How ABWAYS helps</p>
      <p className="mt-1 text-[15px] leading-relaxed text-charcoal/75">{o.help}</p>
    </Link>
  );
}

export function CaseStudyPlaceholderCard({ slot }: { slot: (typeof caseStudySlots)[number]; index?: number }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={casePhotos[slot.industry].src} alt={casePhotos[slot.industry].alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/10 to-transparent" aria-hidden />
        <span className="absolute left-4 top-4 rounded-full bg-yellow px-3 py-1 text-[12px] font-semibold text-navy">{slot.industry}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-navy">{demoCases[slot.industry].client}</h3>
        <dl className="mt-4 space-y-2 text-[14px]">
          {[
            ["Challenge", demoCases[slot.industry].challenge],
            ["Strategy", demoCases[slot.industry].strategy],
            ["Results", demoCases[slot.industry].outcomes.join(" · ")],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-3">
              <dt className="w-20 shrink-0 font-semibold text-navy">{k}</dt>
              <dd className="text-charcoal/75">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 flex flex-wrap gap-2">
          {slot.services.map((s) => (
            <li key={s} className="rounded-full border border-navy/8 bg-white/70 px-3 py-1 text-[12.5px] font-medium text-charcoal/80">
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
    <article className="card card-hover group flex h-full flex-col p-3">
      <div className="aspect-[5/3] overflow-hidden rounded-[16px]">
        <div className="relative h-full transition-transform duration-700 ease-out group-hover:scale-105">
          <Image src={insightPhotos[n % insightPhotos.length].src} alt={insightPhotos[n % insightPhotos.length].alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3 px-3 text-[13px]">
        <span className="rounded-full bg-gradient-to-r from-yellow to-[#ffdc6b] px-3 py-1 font-semibold text-navy">{category}</span>
        <span className="inline-flex items-center gap-1.5 text-charcoal/55">
          <Calendar className="size-3.5" aria-hidden /> {n + 4} min read
        </span>
      </div>
      <h3 className="mt-3 px-3 font-display text-xl font-bold leading-snug text-navy">{title}</h3>
      <span className="mt-auto inline-flex items-center gap-1.5 px-3 pb-3 pt-4 text-sm font-medium text-charcoal/60">
        Read article <ArrowRight className="size-4" aria-hidden />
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

