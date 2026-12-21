export const site = {
  name: "ABWAYS",
  category: "Business Growth Agency",
  tagline: "Launch. Grow. Scale.",
  headline: "Beyond Marketing. We Help You Grow Your Business.",
  statement: "Beyond Marketing. Into Business Growth.",
  promise: "We don't just market businesses. We build growth systems that move businesses forward.",
  description:
    "We help businesses build powerful brands, attract customers and scale revenue through strategy, marketing and intelligent growth systems.",
  // Domain is "to be finalised" in the brief — set NEXT_PUBLIC_SITE_URL once confirmed.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.abways.example",
  parent: {
    name: "CINET IT Solutions Pvt. Ltd.",
    url: "https://www.cinet.in",
    display: "www.cinet.in",
    since: 2007,
  },
  relationship: "ABWAYS is a Business Growth Agency brand of CINET IT Solutions Pvt. Ltd.",
  // PLACEHOLDERS — replace with official, approved contact details.
  contact: {
    email: "[Official email — info@cinet.in]",
    phone: "[Official phone — +91 97780 60211]",
    address: "[Office address — 622, Behera Sahi, Near Golap Resort, infront of Kanchanvilla Apartment, Nayapalli, Bhubaneswar - 751012]",
    hours: "[Business hours — 9.30AM - 6.30PM]",
  },
  social: [

    { label: "Instagram", href: "https://www.instagram.com/naturaavya/" },
    { label: "Facebook", href: "https://www.facebook.com/naturaavya" },
  ],
} as const;

export const cta = {
  primary: { label: "Book a Growth Strategy Call", href: "/contact/?type=strategy" },
  secondary: { label: "Request a Business Growth Audit", href: "/contact/?type=audit" },
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; note?: string }[] };
