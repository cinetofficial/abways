import { Eyebrow, IconTile, Section } from "./ui";
import { Reveal } from "./interactive";
import { approach } from "@/lib/services";
import { differentiators } from "@/lib/content";
import { approachIcons, whyIcons } from "@/lib/icons";
import { site } from "@/lib/site";

/** Four-step approach, used on the homepage and About. */
export function ApproachSection({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <Section tone={dark ? "dark" : "light"}>
      <Eyebrow light={dark}>Our approach</Eyebrow>
      <h2 className={`h-sec mt-4 max-w-3xl ${dark ? "" : "text-navy"}`}>
        From business challenge to <span className={dark ? "text-orange" : "mark"}>measurable growth.</span>
      </h2>
      <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {approach.map((s, n) => {
          const last = n === approach.length - 1;
          return (
            <Reveal as="li" i={n} key={s.n} className="h-full">
              <div className={`group h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 ${dark ? "glass" : "card"}`}>
                <div className="flex items-center justify-between">
                  <IconTile icon={approachIcons[n]} tone={last ? "orange" : dark ? "glass" : "dark"} />
                  <span className={`font-display text-4xl font-bold ${dark ? "text-white/10" : "text-navy/10"}`}>{s.n}</span>
                </div>
                <p className={`mt-6 text-sm ${dark ? "text-white/50" : "text-charcoal/50"}`}>Step {n + 1}</p>
                <h3 className={`mt-1 text-2xl font-bold ${dark ? "" : "text-navy"}`}>{s.title}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${dark ? "text-white/65" : "text-charcoal/70"}`}>{s.text}</p>
                {!last && (
                  <span className={`mt-6 block h-0.5 w-10 rounded-full transition-all duration-300 group-hover:w-20 ${dark ? "bg-white/20 group-hover:bg-orange" : "bg-navy/15 group-hover:bg-orange"}`} aria-hidden />
                )}
                {last && <span className="mt-6 block h-0.5 w-20 rounded-full bg-orange" aria-hidden />}
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}

/** Orange "Why ABWAYS" band with six dark cards. */
export function WhySection() {
  return (
    <Section tone="orange">
      <div className="absolute -right-40 -top-24 -z-10 size-[520px] rounded-full border-[70px] border-white/15" aria-hidden />
      <span className="absolute bottom-24 right-[8%] -z-10 size-32 rotate-12 bg-yellow/70" aria-hidden />
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow text-navy before:bg-navy!">Why ABWAYS</p>
          <h2 className="h-sec mt-4 text-navy">More than an agency. Your growth partner.</h2>
        </div>
        <p className="border-l-2 border-navy pl-5 font-display text-xl font-semibold leading-snug text-navy sm:text-2xl">{site.promise}</p>
      </div>
      <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {differentiators.map((d, n) => (
          <Reveal as="li" i={n} key={d.title}>
            <div className="glass-ink group h-full rounded-2xl p-7 text-white transition-transform duration-300 hover:-translate-y-1">
              <IconTile icon={whyIcons[n]} tone="orange" size="sm" />
              <h3 className="mt-6 text-lg font-bold">{d.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{d.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
