import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Layers, Rocket, Sparkles, Trophy } from "lucide-react";
import { Container, GlassCube } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { industries } from "@/lib/content";
import { industryIcons } from "@/lib/icons";
import { site } from "@/lib/site";
import { featuredBuilding, industryPhotos } from "@/lib/images";

/*
 * "Built for businesses that want to grow" — who ABWAYS works with.
 * Facts are structural (pillars, stages, CINET's founding year), never client results.
 * Client logos stay marked placeholders until permissions are confirmed.
 */

const facts = [
  { value: "5", label: "Service pillars", icon: Layers, tone: "from-navy to-navy-2 text-yellow" },
  { value: "5", label: "Stage Growth OS", icon: Rocket, tone: "from-orange to-[#ff9a5c] text-white" },
  { value: String(site.parent.since), label: "CINET tech roots", icon: Trophy, tone: "from-yellow to-[#ffdc6b] text-navy" },
];

// Accent per industry card, all from the ABWAYS palette.
const accents = [
  { icon: "from-navy to-navy-3 text-yellow", label: "text-navy", line: "from-navy via-navy-3 to-transparent" },
  { icon: "from-orange to-[#ff9a5c] text-white", label: "text-orange-ink", line: "from-orange via-yellow to-transparent" },
  { icon: "from-yellow to-[#ffdc6b] text-navy", label: "text-[#9a6b00]", line: "from-yellow via-orange to-transparent" },
  { icon: "from-charcoal to-navy-2 text-orange", label: "text-charcoal", line: "from-charcoal via-orange to-transparent" },
];

export function TrustSection() {
  const [lead, ...rest] = industries;
  const LeadIcon = industryIcons[lead.slug];

  return (
    <section className="relative isolate overflow-hidden bg-offwhite py-20 sm:py-28">
      <Backdrop />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <GlassCube className="left-[3%] top-16 size-16 rotate-12" />
        <GlassCube className="bottom-28 right-[3%] size-20 -rotate-12 [animation-delay:-7s]" />
        <GlassCube className="right-[46%] top-10 hidden size-9 rotate-45 [animation-delay:-3s] lg:block" />
      </div>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-12 xl:gap-16">
          {/* ── Left: message ── */}
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-[13px] font-semibold text-navy shadow-[0_8px_24px_-12px_rgb(21_23_45/0.25)] backdrop-blur">
              <Sparkles className="size-4 text-orange" aria-hidden />
              Who we work with
            </span>

            <h2 className="mt-7 font-display text-[40px] font-bold leading-[1.04] tracking-[-0.035em] text-navy sm:text-[54px] lg:text-[44px] xl:text-[52px]">
              Built for businesses
              <br />
              that want to{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-orange via-[#ff8f3a] to-yellow bg-clip-text text-transparent">Grow</span>
                <span className="text-orange">.</span>
                <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 200 16" fill="none" aria-hidden preserveAspectRatio="none">
                  <path className="draw" d="M3 12 C 50 3, 120 2, 197 9" stroke="url(#ts-swoosh)" strokeWidth="5" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="ts-swoosh" x1="0" x2="1">
                      <stop offset="0" stopColor="#FF762E" />
                      <stop offset="1" stopColor="#FFC928" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h2>

            <p className="mt-8 max-w-[30rem] text-lg leading-relaxed text-charcoal/70">
              Founders, SMEs and growing brands that want brand, marketing and sales working as one connected growth plan.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
              {facts.map((f, i) => (
                <Reveal
                  key={f.label}
                  i={i}
                  className="group rounded-[20px] border border-white/80 bg-white/70 p-3.5 shadow-[0_18px_40px_-24px_rgb(21_23_45/0.35)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 sm:p-4"
                >
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br shadow-[0_8px_18px_-8px_rgb(21_23_45/0.5)] transition-transform duration-300 group-hover:-rotate-6 sm:size-11 ${f.tone}`}
                    >
                      <f.icon className="size-[18px]" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-2xl font-bold leading-none text-navy sm:text-[28px]">{f.value}</span>
                      <span className="mt-1 block text-[11.5px] font-medium leading-tight text-charcoal/60 sm:text-[12.5px]">{f.label}</span>
                    </span>
                  </dd>
                </Reveal>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/industries/"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-navy via-navy-3 to-orange px-7 py-4 text-[15px] font-semibold text-white shadow-[0_16px_34px_-14px_rgb(255_118_46/0.7)] transition-all duration-300 hover:shadow-[0_20px_40px_-12px_rgb(255_118_46/0.85)] hover:brightness-110"
              >
                Explore industries
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link href="/about/" className="group inline-flex items-center gap-3 text-[15px] font-semibold text-navy">
                <span className="grid size-12 place-items-center rounded-full border border-white bg-white/80 text-orange shadow-[0_10px_24px_-10px_rgb(21_23_45/0.35)] backdrop-blur transition-all duration-300 group-hover:bg-orange group-hover:text-white">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
                Our story
              </Link>
            </div>
            <p className="mt-6 text-[13px] text-charcoal/55">
              Part of <span className="font-semibold text-navy">{site.parent.name}</span>, working in technology since {site.parent.since}.
            </p>
          </div>

          {/* ── Right: industries ── */}
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <Reveal as="li" i={0} className="sm:col-span-2">
              <Link
                href={`/industries/${lead.slug}/`}
                className="group relative isolate flex min-h-[260px] flex-col justify-between gap-8 overflow-hidden rounded-[26px] bg-navy p-7 text-white shadow-[0_36px_70px_-32px_rgb(21_23_45/0.75)] ring-1 ring-white/10 sm:p-8"
              >
                <span className="absolute inset-y-0 right-0 -z-10 w-[56%] [mask-image:linear-gradient(90deg,transparent,#000_35%)] max-sm:w-full max-sm:opacity-35">
                  <Image
                    src={featuredBuilding.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 60vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </span>
                <span className="absolute -left-20 -top-24 -z-10 size-72 rounded-full bg-orange/20 blur-3xl" aria-hidden />
                <span className="absolute right-6 top-6 grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-navy">
                  <ArrowRight className="size-5 transition-transform group-hover:-rotate-45" aria-hidden />
                </span>
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-orange to-[#ff9a5c] text-navy shadow-[0_12px_28px_-10px_rgb(255_118_46/0.8)] transition-transform duration-300 group-hover:-rotate-6">
                  {LeadIcon && <LeadIcon className="size-6" aria-hidden />}
                </span>
                <div className="relative max-w-[54%] max-sm:max-w-full">
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-orange">Industry 01</p>
                  <h3 className="mt-2 font-display text-[26px] font-bold leading-tight sm:text-[30px]">{lead.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/75">{lead.short}</p>
                </div>
              </Link>
            </Reveal>

            {rest.map((ind, n) => {
              const Icon = industryIcons[ind.slug];
              const a = accents[n % accents.length];
              return (
                <Reveal as="li" i={n + 1} key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}/`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/80 bg-white/65 p-6 shadow-[0_22px_48px_-28px_rgb(21_23_45/0.45)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/85 hover:shadow-[0_30px_60px_-28px_rgb(21_23_45/0.55)]"
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`grid size-12 place-items-center rounded-full bg-gradient-to-br shadow-[0_10px_22px_-10px_rgb(21_23_45/0.55)] transition-transform duration-300 group-hover:-rotate-6 ${a.icon}`}
                      >
                        {Icon && <Icon className="size-5" aria-hidden />}
                      </span>
                      <span className="grid size-9 place-items-center rounded-full border border-navy/10 bg-white/70 text-charcoal/50 transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-white">
                        <ArrowUpRight className="size-4" aria-hidden />
                      </span>
                    </div>
                    <p className={`mt-6 text-[11.5px] font-bold uppercase tracking-[0.18em] ${a.label}`}>Industry 0{n + 2}</p>
                    <h3 className="mt-1.5 font-display text-[19px] font-bold text-navy">{ind.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-charcoal/65">{ind.short}</p>
                    <span
                      className={`absolute inset-x-6 bottom-0 h-[3px] origin-left scale-x-50 rounded-full bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100 ${a.line}`}
                      aria-hidden
                    />
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>

        {/* Industry photo strip (client logos can replace it once permissions are confirmed) */}
        <div className="mt-20 flex flex-col gap-5 overflow-hidden rounded-[22px] border border-white/80 bg-white/60 p-5 shadow-[0_18px_40px_-28px_rgb(21_23_45/0.4)] backdrop-blur-xl sm:p-6 lg:flex-row lg:items-center lg:gap-8">
          <div className="shrink-0 lg:w-56">
            <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-navy">Sectors we serve</p>
            <p className="mt-1 text-[12px] leading-snug text-charcoal/55">Growth programmes shaped around how each market buys.</p>
          </div>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <ul className="marquee flex w-max gap-4 pr-4">
              {[0, 1].flatMap((copy) =>
                industries.map((ind, i) => (
                  <li
                    key={`${copy}-${i}`}
                    aria-hidden={copy === 1}
                    className="flex h-14 w-60 shrink-0 items-center gap-3 rounded-xl border border-white bg-white/80 p-1.5 pr-4 shadow-[0_8px_20px_-14px_rgb(21_23_45/0.4)]"
                  >
                    <span className="relative h-full w-16 shrink-0 overflow-hidden rounded-lg">
                      <Image src={industryPhotos[ind.slug].src} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="truncate text-[13px] font-semibold text-navy">{ind.title}</span>
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* Soft colour wash, skyline, bottom wave and floating glass cubes. */
function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)]" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_0%_10%,rgb(255_118_46/0.16),transparent_70%),radial-gradient(50%_45%_at_100%_0%,rgb(255_201_40/0.2),transparent_70%),radial-gradient(55%_60%_at_85%_100%,rgb(42_45_77/0.14),transparent_70%)]" />

      {/* Skyline, bottom-left */}
      <svg className="absolute bottom-0 left-0 hidden h-[300px] w-[520px] opacity-[0.16] lg:block" viewBox="0 0 520 300" preserveAspectRatio="xMinYMax meet">
        <defs>
          <linearGradient id="ts-sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2A2D4D" />
            <stop offset="1" stopColor="#15172D" />
          </linearGradient>
        </defs>
        {[
          [0, 120, 46],
          [52, 60, 38],
          [96, 150, 30],
          [132, 90, 44],
          [182, 30, 34],
          [222, 130, 40],
          [268, 170, 30],
          [304, 110, 42],
          [352, 190, 34],
          [392, 150, 40],
          [438, 210, 36],
          [480, 230, 40],
        ].map(([x, y, w]) => (
          <g key={x}>
            <rect x={x} y={y} width={w} height={300 - y} fill="url(#ts-sky)" />
            {Array.from({ length: Math.floor((300 - y) / 22) }).map((_, r) => (
              <rect key={r} x={x + 8} y={y + 12 + r * 22} width={w - 16} height="4" fill="#FFC928" opacity={(r + x) % 3 === 0 ? 0.9 : 0.25} />
            ))}
          </g>
        ))}
      </svg>

      {/* Bottom wave */}
      <svg className="absolute -bottom-px left-0 h-[160px] w-full" viewBox="0 0 1440 160" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ts-wave" x1="0" x2="1">
            <stop offset="0" stopColor="#15172D" stopOpacity=".0" />
            <stop offset=".35" stopColor="#2A2D4D" stopOpacity=".22" />
            <stop offset=".75" stopColor="#FF762E" stopOpacity=".22" />
            <stop offset="1" stopColor="#FFC928" stopOpacity=".18" />
          </linearGradient>
        </defs>
        <path d="M0 160 L0 120 C 360 40, 700 160, 1060 80 C 1240 40, 1360 60, 1440 90 L1440 160 Z" fill="url(#ts-wave)" />
      </svg>

    </div>
  );
}

