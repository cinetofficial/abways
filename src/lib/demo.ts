// ─────────────────────────────────────────────────────────────────────────────
// DEMO CONTENT — fictional people, companies, quotes and case studies used to
// show the finished design. None of it describes real ABWAYS clients or staff.
// Replace every entry with real, approved details before the site goes live.
// ─────────────────────────────────────────────────────────────────────────────

export const demoTeam = [
  { name: "Rohan Malhotra", role: "Founder & Growth Director" },
  { name: "Priya Nair", role: "Head of Strategy" },
  { name: "Karan Shah", role: "Performance Marketing Lead" },
  { name: "Ananya Rao", role: "Brand & Content Lead" },
];

export const demoTestimonials = [
  {
    quote:
      "ABWAYS started with our business goals, not a list of posts. For the first time our marketing, sales follow-up and reporting feel like one connected system.",
    name: "Neha Kapoor",
    role: "Marketing Head, Skyline Habitat Developers",
  },
  {
    quote:
      "They rebuilt our admissions journey end to end, from the first ad to the counsellor call. Our team now knows exactly which enquiries to prioritise.",
    name: "Meera Iyer",
    role: "Director, BrightPath Learning Academy",
  },
  {
    quote:
      "Clear positioning, sharper creative and honest weekly reporting. It finally feels like we have a growth partner rather than another vendor.",
    name: "Sana Qureshi",
    role: "Co-founder, Urban Weave",
  },
];

/** Case study content, keyed by the industry of each showcase slot. */
export const demoCases: Record<
  string,
  { client: string; challenge: string; strategy: string; execution: string; outcomes: string[] }
> = {
  "Real Estate & Property": {
    client: "Skyline Habitat Developers",
    challenge: "A new residential launch was relying on broker networks and walk-ins, with no predictable flow of qualified buyer enquiries.",
    strategy: "Position the project around lifestyle and location, then build a lead engine that qualifies buyers by budget and timeline before sales gets involved.",
    execution: "Launch campaigns on Meta and Google, a project microsite with booking forms, WhatsApp follow-ups and a CRM pipeline for the sales team.",
    outcomes: ["Qualified site-visit pipeline", "Faster lead response", "Clear cost-per-lead view"],
  },
  "Education & Training": {
    client: "BrightPath Learning Academy",
    challenge: "Strong teaching results, but a brand that looked like every other institute and an admissions season that depended on word of mouth.",
    strategy: "Define a distinct brand promise for parents and students, and support it with year-round content that builds trust before admissions open.",
    execution: "Brand refresh, student success content, social media calendar and an enquiry-to-counselling workflow for the admissions team.",
    outcomes: ["Consistent brand presence", "Higher-intent enquiries", "Structured admissions follow-up"],
  },
  "D2C & E-commerce": {
    client: "Urban Weave",
    challenge: "Ad spend was growing faster than revenue, and too many visitors were leaving the store without buying.",
    strategy: "Rebalance spend toward proven audiences and fix the leaks in the store journey before scaling budgets again.",
    execution: "Performance campaign restructure, product page and checkout CRO, and abandoned-cart automation across email and WhatsApp.",
    outcomes: ["Leaner ad spend", "Smoother checkout", "Recovered abandoned carts"],
  },
};
