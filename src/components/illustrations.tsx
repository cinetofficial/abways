// Abstract brand illustrations (flat shapes in the ABWAYS palette). Decorative only.

const GridLines = () => (
  <g opacity=".08">
    {[0, 48, 96, 144, 192, 240, 288, 336].map((x) => (
      <line key={x} x1={x} y1="0" x2={x} y2="160" stroke="#fff" />
    ))}
  </g>
);

export function HeroGraphic() {
  const bars = [
    { x: 70, y: 350, h: 120, fill: "#2A2D4D", cap: "rgba(255,255,255,.28)" },
    { x: 148, y: 300, h: 170, fill: "#2A2D4D", cap: "rgba(255,255,255,.28)" },
    { x: 226, y: 255, h: 215, fill: "#2A2D4D", cap: "#FFC928" },
    { x: 304, y: 200, h: 270, fill: "#FFC928" },
    { x: 382, y: 140, h: 330, fill: "#FF762E" },
  ];
  const tags = [
    { cx: 135, cy: 405, ty: 343, label: "Launch", d: "1s" },
    { cx: 300, cy: 270, ty: 208, label: "Grow", d: "1.35s" },
    { cx: 468, cy: 112, ty: 50, label: "Scale", d: "1.7s" },
  ];
  return (
    <svg viewBox="0 0 560 520" className="h-auto w-full" role="img" aria-label="Rising bars and a growth curve passing through Launch, Grow and Scale">
      <circle className="spin-slow" cx="300" cy="280" r="228" fill="none" stroke="rgba(255,255,255,.12)" strokeDasharray="2 10" />
      <circle cx="300" cy="280" r="160" fill="none" stroke="rgba(255,255,255,.08)" />
      <path d="M560 520 L560 360 A160 160 0 0 0 400 520 Z" fill="#FF762E" />
      <rect x="44" y="40" width="46" height="46" fill="#FFC928" transform="rotate(12 67 63)" />
      {bars.map((b, i) => (
        <g key={b.x}>
          <rect className="grow" x={b.x} y={b.y} width="52" height={b.h} fill={b.fill} style={{ animationDelay: `${i * 0.15}s` }} />
          {b.cap && <rect className="grow" x={b.x} y={b.y} width="52" height="6" fill={b.cap} style={{ animationDelay: `${i * 0.15}s` }} />}
        </g>
      ))}
      <line x1="40" y1="470" x2="540" y2="470" stroke="rgba(255,255,255,.3)" />
      <path
        className="draw"
        d="M30 440 C 140 430, 170 360, 230 330 S 330 250, 380 200 S 470 90, 540 60"
        fill="none"
        stroke="#FF762E"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {tags.map((t) => (
        <g key={t.label} className="rise" style={{ animationDelay: t.d }}>
          <circle cx={t.cx} cy={t.cy} r="15" fill="#15172D" stroke="#FFC928" strokeWidth="5" />
          <rect x={t.cx - 46} y={t.ty} width="92" height="34" rx="6" fill="#fff" />
          <text x={t.cx} y={t.ty + 23} textAnchor="middle" fontFamily="var(--font-grotesk), sans-serif" fontWeight="700" fontSize="16" fill="#15172D">
            {t.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

const industryArt: Record<string, React.ReactNode> = {
  "real-estate": (
    <g>
      <rect x="30" y="60" width="62" height="80" fill="#2A2D4D" />
      {[74, 96, 118].map((y) => (
        <rect key={y} x="42" y={y} width="38" height="8" fill="rgba(255,255,255,.18)" />
      ))}
      <rect x="110" y="30" width="62" height="110" fill="#FF762E" />
      {[44, 66, 88, 110].map((y) => (
        <rect key={y} x="122" y={y} width="38" height="8" fill="#15172D" />
      ))}
      <rect x="190" y="80" width="62" height="60" fill="#2A2D4D" />
      {[94, 116].map((y) => (
        <rect key={y} x="202" y={y} width="38" height="8" fill="rgba(255,255,255,.18)" />
      ))}
      <rect x="250" y="45" width="62" height="95" fill="#FFC928" />
      {[59, 81, 103].map((y) => (
        <rect key={y} x="262" y={y} width="38" height="8" fill="#15172D" />
      ))}
    </g>
  ),
  education: (
    <g>
      <path d="M40 70 L170 30 L300 70 L170 110Z" fill="#FF762E" />
      <path d="M90 86 L90 120 Q170 150 250 120 L250 86 L170 110Z" fill="#2A2D4D" />
      <line x1="300" y1="70" x2="300" y2="118" stroke="#FFC928" strokeWidth="5" />
      <circle cx="300" cy="124" r="9" fill="#FFC928" />
    </g>
  ),
  "msme-manufacturing": (
    <g>
      <circle cx="110" cy="80" r="52" fill="none" stroke="#FF762E" strokeWidth="16" strokeDasharray="18 9" />
      <circle cx="110" cy="80" r="20" fill="#FFC928" />
      <circle cx="225" cy="62" r="34" fill="none" stroke="#FFC928" strokeWidth="12" strokeDasharray="12 7" />
      <circle cx="225" cy="62" r="12" fill="#FF762E" />
      <rect x="160" y="112" width="160" height="30" fill="#2A2D4D" />
    </g>
  ),
  "d2c-ecommerce": (
    <g>
      <rect x="50" y="50" width="90" height="90" fill="#FF762E" />
      <path d="M72 50 Q95 14 118 50" fill="none" stroke="#15172D" strokeWidth="6" />
      <rect x="160" y="74" width="66" height="66" fill="#FFC928" />
      <rect x="244" y="96" width="44" height="44" fill="#2A2D4D" />
      <path d="M40 30 L300 30" stroke="rgba(255,255,255,.2)" strokeDasharray="4 6" />
    </g>
  ),
  "professional-services": (
    <g>
      <rect x="60" y="56" width="220" height="86" rx="6" fill="#2A2D4D" />
      <path d="M130 56 L130 38 L210 38 L210 56" fill="none" stroke="#FF762E" strokeWidth="8" />
      <rect x="60" y="86" width="220" height="10" fill="#FF762E" />
      <rect x="156" y="80" width="28" height="22" fill="#FFC928" />
    </g>
  ),
};

export function IndustryArt({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 340 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="340" height="160" fill="#15172D" />
      <GridLines />
      <g className="origin-bottom [transform-box:fill-box] transition-transform duration-700 ease-out group-hover:scale-[1.04]">{industryArt[slug]}</g>
    </svg>
  );
}

const insightArt = [
  <g key="a">
    <rect width="400" height="240" fill="#FF762E" />
    <path d="M0 200 C 120 190, 180 120, 250 90 S 360 30, 400 20" fill="none" stroke="#15172D" strokeWidth="10" />
    <rect x="40" y="40" width="70" height="70" fill="#FFC928" />
  </g>,
  <g key="b">
    <rect width="400" height="240" fill="#15172D" />
    <path d="M70 40 L330 40 L250 130 L250 200 L150 200 L150 130Z" fill="none" stroke="#FFC928" strokeWidth="8" strokeLinejoin="round" />
    <circle cx="200" cy="90" r="16" fill="#FF762E" />
    <circle cx="200" cy="160" r="10" fill="#FF762E" />
  </g>,
  <g key="c">
    <rect width="400" height="240" fill="#FFC928" />
    <circle cx="270" cy="120" r="80" fill="#15172D" />
    <circle cx="270" cy="120" r="34" fill="#FF762E" />
    <rect x="40" y="60" width="150" height="24" fill="#15172D" />
    <rect x="40" y="106" width="120" height="24" fill="#15172D" />
    <rect x="40" y="152" width="90" height="24" fill="#15172D" />
  </g>,
];

export function InsightArt({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {insightArt[i % insightArt.length]}
    </svg>
  );
}
