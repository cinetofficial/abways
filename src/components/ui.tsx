import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Plus, Sparkles } from "lucide-react";
import { cta } from "@/lib/site";
import { Magnetic } from "./interactive";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "dark" | "ghost" | "line" | "outline-light" | "outline-dark";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: BtnProps) {
  const style = {
    primary: "btn-primary",
    dark: "btn-dark",
    ghost: "btn-ghost",
    "outline-light": "btn-ghost",
    line: "btn-line",
    "outline-dark": "btn-line",
  }[variant];
  return (
    <Link href={href} className={`btn group/btn ${style} ${className}`}>
      {children}
      <ArrowRight className="size-[18px] transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
    </Link>
  );
}

export function TextLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[15px] font-semibold transition-colors ${
        light ? "text-white hover:text-yellow" : "text-navy hover:text-orange-ink"
      }`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

/** Eyebrow with the orange diamond. */
export function Eyebrow({ children, light = false, className = "" }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`pill-label ${light ? "pill-label-dark" : ""} ${className}`}>
      <Sparkles className="size-3.5 shrink-0 text-orange" aria-hidden />
      {children}
    </p>
  );
}

// Kept for older call sites.
export function Label({ children, light = false }: { n?: string; children: React.ReactNode; light?: boolean }) {
  return <Eyebrow light={light}>{children}</Eyebrow>;
}

/** Section header: eyebrow, uppercase headline, supporting text; optional action on the right. */
export function SectionHead({
  label,
  title,
  text,
  light = false,
  aside,
}: {
  n?: string;
  label: string;
  title: React.ReactNode;
  text?: string;
  light?: boolean;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <Eyebrow light={light}>{label}</Eyebrow>
        <h2 className={`h-sec mt-5 ${light ? "text-white" : "text-navy"}`}>{gradLast(title)}</h2>
        {text && <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${light ? "text-white/70" : "text-charcoal/70"}`}>{text}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}

// Smaller stacked heading used inside inner pages.
export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`mt-5 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-[40px] ${light ? "text-white" : "text-navy"}`}>{gradLast(title)}</h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/70" : "text-charcoal/70"}`}>{text}</p>}
    </div>
  );
}

/** Square icon tile used on cards. */
export function IconTile({
  icon: Icon,
  tone = "dark",
  size = "md",
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  tone?: "dark" | "orange" | "soft" | "glass";
  size?: "sm" | "md" | "lg";
}) {
  const t = {
    dark: "bg-gradient-to-br from-navy to-navy-3 text-yellow shadow-[0_10px_22px_-10px_rgb(21_23_45/0.6)]",
    orange: "bg-gradient-to-br from-orange to-[#ff9a5c] text-white shadow-[0_10px_22px_-10px_rgb(255_118_46/0.8)]",
    soft: "bg-gradient-to-br from-yellow to-[#ffdc6b] text-navy shadow-[0_10px_22px_-10px_rgb(201_150_0/0.6)]",
    glass: "bg-white/10 text-yellow ring-1 ring-white/20 backdrop-blur",
  }[tone];
  const s = {
    sm: "size-10 rounded-full [&>svg]:size-[18px]",
    md: "size-12 rounded-full [&>svg]:size-5",
    lg: "size-[68px] rounded-full [&>svg]:size-7",
  }[size];
  return (
    <span className={`grid shrink-0 place-items-center transition-transform duration-300 group-hover:-rotate-6 ${t} ${s}`}>
      <Icon aria-hidden />
    </span>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: c.href })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-white/55">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="hover:text-white">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-yellow">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </nav>
  );
}

/** Colours the last sentence of a plain-string headline orange ("Beyond marketing. Into business growth."). */
function accentLast(title: React.ReactNode) {
  if (typeof title !== "string") return title;
  const parts = title.match(/[^.?!]+[.?!]?/g)?.map((p) => p.trim()) ?? [title];
  if (parts.length < 2) return title;
  const last = parts.pop();
  return (
    <>
      {parts.join(" ")} <span className="text-orange">{last}</span>
    </>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  text,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden rounded-b-[36px] bg-navy pb-20 pt-32 text-white sm:rounded-b-[56px] sm:pb-24 sm:pt-36">
      {/* Backdrop: deep gradient, aurora glows, a perspective grid that fades out */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_0%_0%,#20234a_0%,#15172D_45%,#0f1024_100%)]" aria-hidden />
      <div className="ph-aurora absolute -right-[10%] -top-[30%] -z-10 size-[780px] rounded-full opacity-70 blur-[110px]" aria-hidden />
      <div className="absolute -bottom-40 -left-24 -z-10 size-[460px] rounded-full bg-orange/20 blur-[120px]" aria-hidden />
      <div className="absolute bottom-0 left-1/3 -z-10 size-[340px] rounded-full bg-[#3b3f8a]/40 blur-[110px]" aria-hidden />
      <div
        className="grid-lines absolute inset-0 -z-10 [mask-image:radial-gradient(75%_70%_at_70%_40%,#000_10%,transparent_75%)]"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-orange/60 to-transparent" aria-hidden />
      <HeroOrbit />
      <Container>
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 max-w-3xl lg:max-w-[min(48rem,58%)]">
          {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
          <h1 className="rise mt-4 text-[2.6rem] font-bold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
            {accentLast(title)}
          </h1>
          {text && <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-white/75 [animation-delay:.12s]">{text}</p>}
          {children && <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:.2s]">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

/** Decorative glass orbit on the right of inner-page heroes. */
function HeroOrbit() {
  const chips = [
    { label: "Launch", cls: "left-[-6%] top-[18%]", dot: "bg-orange", delay: "0s" },
    { label: "Grow", cls: "right-[-4%] top-[44%]", dot: "bg-yellow", delay: "-2s" },
    { label: "Scale", cls: "bottom-[10%] left-[8%]", dot: "bg-white", delay: "-4s" },
  ];
  return (
    <div
      className="pointer-events-none absolute right-[max(2rem,calc((100vw-1320px)/2+1rem))] top-1/2 -z-10 hidden size-[440px] -translate-y-[42%] lg:block xl:size-[480px]"
      aria-hidden
    >
      {/* rings */}
      <svg viewBox="0 0 480 480" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="ph-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFC928" />
            <stop offset=".5" stopColor="#FF762E" />
            <stop offset="1" stopColor="#FF762E" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="240" cy="240" r="228" fill="none" stroke="rgb(255 255 255 / .07)" />
        <circle cx="240" cy="240" r="168" fill="none" stroke="rgb(255 255 255 / .08)" strokeDasharray="2 8" />
        <circle cx="240" cy="240" r="108" fill="none" stroke="rgb(255 255 255 / .1)" />
        <g className="ph-spin origin-center [animation-duration:28s]">
          <circle cx="240" cy="240" r="228" fill="none" stroke="url(#ph-ring)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="300 1133" />
        </g>
        <g className="ph-spin origin-center [animation-direction:reverse] [animation-duration:20s]">
          <circle cx="240" cy="240" r="168" fill="none" stroke="url(#ph-ring)" strokeWidth="2" strokeLinecap="round" strokeDasharray="160 896" />
        </g>
      </svg>

      {/* orbiting points */}
      <div className="ph-spin absolute inset-0 [animation-duration:28s]">
        <span className="absolute left-1/2 top-[2.5%] size-3.5 -translate-x-1/2 rounded-full bg-yellow shadow-[0_0_18px_4px_rgb(255_201_40/0.6)]" />
      </div>
      <div className="ph-spin absolute inset-[15%] [animation-direction:reverse] [animation-duration:20s]">
        <span className="absolute bottom-[1%] left-1/2 size-3 -translate-x-1/2 rounded-full bg-orange shadow-[0_0_16px_4px_rgb(255_118_46/0.65)]" />
      </div>

      {/* core */}
      <div className="absolute inset-[30%] grid place-items-center rounded-full border border-white/15 bg-white/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_30px_80px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl">
        <span className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFC928,#FF762E_55%,#b8431a)] opacity-90 shadow-[0_0_60px_10px_rgb(255_118_46/0.35)]" />
        <span className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle_at_30%_25%,rgb(255_255_255/0.55),transparent_40%)]" />
        <Sparkles className="relative size-10 text-navy" strokeWidth={2.2} />
      </div>

      {/* glass chips */}
      {chips.map((c) => (
        <span
          key={c.label}
          className={`blob-float absolute flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15),0_14px_30px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md ${c.cls}`}
          style={{ animationDelay: c.delay }}
        >
          <span className={`size-2 rounded-full ${c.dot}`} />
          {c.label}
        </span>
      ))}
    </div>
  );
}

/** Soft colour fields behind a section, so glass cards have something to frost. */
export function Ambient({ tone = "light", cubes = false }: { tone?: "light" | "white" | "dark" | "orange"; cubes?: boolean }) {
  const set = {
    light: ["bg-orange/25", "bg-yellow/30", "bg-orange/15"],
    white: ["bg-yellow/25", "bg-orange/18", "bg-yellow/15"],
    dark: ["bg-orange/25", "bg-yellow/12", "bg-[#3b3f8a]/35"],
    orange: ["bg-yellow/60", "bg-white/25", "bg-[#ff5a1f]/60"],
  }[tone];
  const layer = (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${
        tone === "light" || tone === "white" ? "[mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_82%,transparent)]" : ""
      }`}
      aria-hidden
    >
      <span className={`blob -left-24 top-10 size-[380px] ${set[0]}`} />
      <span className={`blob -right-20 top-1/3 size-[440px] ${set[1]} [animation-delay:-6s]`} />
      <span className={`blob bottom-0 left-1/3 size-[320px] ${set[2]} [animation-delay:-12s]`} />
      {(tone === "light" || tone === "white") && (
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_0%_10%,rgb(255_118_46/0.1),transparent_70%),radial-gradient(50%_45%_at_100%_0%,rgb(255_201_40/0.14),transparent_70%),radial-gradient(55%_60%_at_85%_100%,rgb(42_45_77/0.08),transparent_70%)]" />
      )}
    </div>
  );
  return (
    <>
      {layer}
      {cubes && (
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <GlassCube className="left-[2%] top-14 hidden size-14 rotate-12 md:block" />
          <GlassCube className="bottom-16 right-[2.5%] hidden size-16 -rotate-12 [animation-delay:-6s] md:block" />
        </div>
      )}
    </>
  );
}

export function Section({
  children,
  tone = "light",
  className = "",
  id,
  ambient = true,
  cubes = false,
}: {
  children: React.ReactNode;
  tone?: "light" | "white" | "dark" | "orange";
  className?: string;
  id?: string;
  ambient?: boolean;
  cubes?: boolean;
}) {
  const bg = {
    light: "bg-offwhite",
    white: "bg-offwhite",
    dark: "bg-navy text-white",
    orange: "bg-orange text-navy",
  }[tone];
  return (
    <section id={id} className={`band relative isolate overflow-hidden ${bg} ${className}`}>
      {tone === "dark" && <div className="grid-lines absolute inset-0 -z-10" aria-hidden />}
      {ambient && <Ambient tone={tone} cubes={cubes} />}
      <Container>{children}</Container>
    </section>
  );
}

export function FAQList({ faqs }: { faqs: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="card group px-6 py-5 open:border-orange/50">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold text-navy">
            {f.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-offwhite text-orange-ink transition-transform duration-300 group-open:rotate-45 group-open:bg-orange group-open:text-navy">
              <Plus className="size-4" aria-hidden />
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/75">{f.a}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}

/** Bracketed note marking content the ABWAYS team must supply. */
export function Placeholder({ label = "Content to be supplied" }: { label?: string }) {
  return <span className="todo">[{label}]</span>;
}

export function CTASection({
  title,
  text = "Let's identify your biggest growth opportunities and build a strategy to unlock them.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-28">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      <div className="glow absolute inset-0 -z-10" aria-hidden />
      <Ambient tone="dark" />
      <svg className="absolute -bottom-10 right-0 -z-10 h-[320px] w-[560px] max-w-full opacity-90" viewBox="0 0 560 320" aria-hidden>
        <path className="draw" d="M0 300 C 160 290, 260 220, 330 150 S 470 30, 560 20" fill="none" stroke="#FF762E" strokeWidth="5" />
        <circle cx="330" cy="150" r="10" fill="#FFC928" />
        <rect className="grow" x="470" y="140" width="60" height="180" fill="#FF762E" opacity=".9" />
        <rect className="grow" x="390" y="200" width="60" height="120" fill="#FFC928" opacity=".85" style={{ animationDelay: ".15s" }} />
      </svg>
      <Container>
        <h2 className="h-sec max-w-3xl lg:text-[64px]!">
          {title ?? (
            <>
              Ready to move your <span className="text-orange">business forward?</span>
            </>
          )}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{text}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <Button href={cta.primary.href}>{cta.primary.label}</Button>
          </Magnetic>
          <Button href={cta.secondary.href} variant="ghost">
            {cta.secondary.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function CheckList({ items, light = false }: { items: readonly string[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className={`flex gap-3 ${light ? "text-white/85" : "text-charcoal/85"}`}>
          <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${light ? "bg-orange/20 text-orange" : "bg-orange/15 text-orange-ink"}`}>
            <Check className="size-3.5" strokeWidth={3} aria-hidden />
          </span>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

/** Colours the last word of a string heading with the orange→yellow gradient. */
export function gradLast(title: React.ReactNode) {
  if (typeof title !== "string") return title;
  const m = title.match(/^(.*\s)?(\S+?)([.!?]?)$/);
  if (!m) return title;
  const [, head = "", word, punct] = m;
  return (
    <>
      {head}
      <span className="text-grad">{word}</span>
      {punct && <span className="text-orange">{punct}</span>}
    </>
  );
}

/** Floating frosted cube used as decoration on light sections. */
export function GlassCube({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`blob-float pointer-events-none absolute rounded-[22%] border border-white/80 bg-[linear-gradient(135deg,rgb(255_255_255/0.85),rgb(255_201_40/0.35)_55%,rgb(255_118_46/0.35))] shadow-[inset_0_1px_0_rgb(255_255_255),inset_-6px_-8px_16px_rgb(255_118_46/0.25),0_18px_36px_-14px_rgb(21_23_45/0.4)] backdrop-blur-md ${className}`}
    />
  );
}
