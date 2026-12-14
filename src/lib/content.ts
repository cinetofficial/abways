import type { FAQ } from "./services";

// ── Growth Solutions ───────────────────────────────────────────
export type Solution = {
  slug: string;
  title: string;
  forWhom: string;
  summary: string;
  challenges: string[];
  services: string[]; // service slugs
  process: { title: string; text: string }[];
  outcomes: string[];
};

export const solutions: Solution[] = [
  {
    slug: "business-launch-system",
    title: "Business Launch System",
    forWhom: "For new businesses entering the market.",
    summary:
      "Everything you need to launch with clarity: positioning, brand identity, go-to-market plan and the first wave of customer acquisition.",
    challenges: [
      "Unclear positioning and target customer",
      "No brand identity or launch assets",
      "Uncertainty about channels and budget",
      "Pressure to generate early traction",
    ],
    services: ["marketing-consulting", "brand-strategy", "social-media-marketing", "performance-marketing"],
    process: [
      { title: "Discover", text: "Market, customer and competitor research." },
      { title: "Position", text: "Brand strategy, identity and offer." },
      { title: "Launch", text: "Go-to-market plan and launch campaigns." },
      { title: "Learn", text: "Measure early signals and refine." },
    ],
    outcomes: ["A clear, credible brand from day one", "A focused go-to-market plan", "Early enquiries and customer feedback"],
  },
  {
    slug: "brand-growth-system",
    title: "Brand Growth System",
    forWhom: "For businesses looking to strengthen their market presence.",
    summary:
      "Sharpen positioning and build consistent visibility through content, social, creative and personal branding.",
    challenges: ["Low brand awareness", "Inconsistent communication", "Undifferentiated market presence", "Weak digital reputation"],
    services: ["brand-strategy", "digital-marketing", "content-marketing", "personal-branding"],
    process: [
      { title: "Audit", text: "Brand and communication review." },
      { title: "Sharpen", text: "Positioning and messaging refinement." },
      { title: "Amplify", text: "Content, social and creative programmes." },
      { title: "Measure", text: "Awareness and engagement tracking." },
    ],
    outcomes: ["Stronger recall and preference", "Consistent brand presence", "An engaged, growing audience"],
  },
  {
    slug: "lead-generation-system",
    title: "Lead Generation System",
    forWhom: "For businesses seeking qualified leads and customer acquisition.",
    summary:
      "A connected system of offers, campaigns, funnels and follow-up that turns attention into qualified enquiries.",
    challenges: ["Inconsistent lead flow", "Poor lead quality", "Leads lost in follow-up", "Unclear cost per acquisition"],
    services: ["lead-generation", "performance-marketing", "conversion-rate-optimisation", "marketing-automation"],
    process: [
      { title: "Offer", text: "Define the offer and audience." },
      { title: "Attract", text: "Meta and Google campaigns." },
      { title: "Capture", text: "Optimised forms and landing pages." },
      { title: "Nurture", text: "Automated follow-up and CRM handover." },
    ],
    outcomes: ["A predictable pipeline", "Higher lead quality", "Faster follow-up and better conversion"],
  },
  {
    slug: "revenue-growth-system",
    title: "Revenue Growth System",
    forWhom: "For businesses looking to improve marketing performance and conversion.",
    summary:
      "Diagnose revenue leaks, align marketing with sales and optimise every stage from enquiry to repeat purchase.",
    challenges: ["Revenue plateau", "Low enquiry-to-sale conversion", "Disconnected sales and marketing", "Weak retention"],
    services: ["revenue-growth-consulting", "growth-marketing", "conversion-rate-optimisation"],
    process: [
      { title: "Diagnose", text: "Revenue engine and funnel analysis." },
      { title: "Align", text: "Sales and marketing alignment." },
      { title: "Optimise", text: "Conversion and retention improvements." },
      { title: "Scale", text: "Invest in what demonstrably works." },
    ],
    outcomes: ["Improved conversion", "Higher customer lifetime value", "Clear revenue visibility"],
  },
  {
    slug: "marketing-automation-system",
    title: "Marketing Automation System",
    forWhom: "For businesses seeking more efficient lead management and customer engagement.",
    summary:
      "CRM, WhatsApp and workflow automation that responds instantly, nurtures consistently and reports clearly.",
    challenges: ["Slow lead response", "Manual, inconsistent follow-up", "Scattered lead data", "Limited reporting"],
    services: ["marketing-automation", "ai-marketing-automation"],
    process: [
      { title: "Map", text: "Lead journey and system audit." },
      { title: "Build", text: "CRM, workflows and integrations." },
      { title: "Automate", text: "WhatsApp and nurture sequences." },
      { title: "Report", text: "Dashboards and campaign intelligence." },
    ],
    outcomes: ["Instant lead response", "Less manual work", "Full pipeline visibility"],
  },
];

export const objectives = [
  { icon: "rocket", title: "I'm Launching a New Business", label: "Launch a New Business", problem: "A new venture needs to be understood, trusted and chosen fast, with no brand history to lean on.", help: "We shape the positioning, identity and go-to-market plan, then run launch campaigns that build early demand.", text: "Start with clear positioning, a brand people trust and a plan to win your first customers.", solution: "business-launch-system" },
  { icon: "sparkles", title: "I Want to Build a Stronger Brand", label: "Build a Powerful Brand", problem: "Good businesses lose to louder ones when their brand is unclear or inconsistent.", help: "We define what you stand for and express it with consistent identity, content and personal branding.", text: "Stand out, communicate consistently and become the name your market remembers.", solution: "brand-growth-system" },
  { icon: "users", title: "I Need More Qualified Leads", label: "Generate More Qualified Leads", problem: "Volume is easy to buy. Leads that match your ideal customer are not.", help: "We build targeted Meta and Google campaigns on top of funnels designed to attract and qualify the right prospects.", text: "Build a predictable flow of enquiries from the customers you actually want.", solution: "lead-generation-system" },
  { icon: "chart", title: "I Want to Increase Sales", label: "Increase Sales & Conversions", problem: "Enquiries arrive, but too many stall between first contact and the final decision.", help: "We fix the journey with CRO, better lead management and timely follow-up that moves buyers forward.", text: "Convert more enquiries into customers and remove leaks from your funnel.", solution: "revenue-growth-system" },
  { icon: "trending", title: "I Want to Scale My Business", label: "Scale Business Revenue", problem: "What got the business here will not take it to the next stage on its own.", help: "We build a growth model across acquisition, conversion and retention, and scale the programmes that are proven to work.", text: "Find the growth levers that work and invest in them with confidence.", solution: "revenue-growth-system" },
  { icon: "bot", title: "I Want to Automate Marketing & Lead Management", label: "Automate Marketing & Lead Management", problem: "Manual follow-ups and scattered data mean missed opportunities and wasted hours.", help: "We set up CRM-based marketing, WhatsApp and lead nurturing automation, and reporting that runs itself.", text: "Respond faster, nurture consistently and see every lead in one place.", solution: "marketing-automation-system" },
] as const;

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);

// ── Industries ─────────────────────────────────────────────────
export type Industry = {
  slug: string;
  title: string;
  short: string;
  heroHeadline: string;
  intro: string;
  challenges: string[];
  opportunities: string[];
  solutions: string[];
  services: string[];
  useCases: { title: string; text: string }[];
  faqs: FAQ[];
};

export const industries: Industry[] = [
  {
    slug: "real-estate",
    title: "Real Estate & Property",
    short: "Project launches, property lead generation and enquiry funnels for developers and brokers.",
    heroHeadline: "Real estate growth solutions that fill site visits.",
    intro:
      "From pre-launch buzz to booking conversions, we help developers and property businesses build trusted brands and generate qualified buyer enquiries.",
    challenges: ["High cost per qualified lead", "Low site-visit conversion", "Long, complex buyer journeys", "Undifferentiated project marketing"],
    opportunities: ["Hyper-local targeting", "Project-specific funnels", "WhatsApp-led follow-up", "Brand-led developer trust"],
    solutions: [
      "Real estate brand positioning",
      "Property marketing strategy",
      "Project launch campaigns",
      "Meta and Google advertising",
      "Property lead generation",
      "Enquiry funnel strategy",
      "Conversion optimisation",
      "Lead nurturing and CRM marketing automation",
    ],
    services: ["brand-strategy", "performance-marketing", "lead-generation", "marketing-automation"],
    useCases: [
      { title: "New project launch", text: "Positioning, launch creative and campaigns to build pre-launch demand." },
      { title: "Inventory sell-through", text: "Targeted campaigns and offers for remaining units." },
      { title: "Site-visit conversion", text: "Automated reminders and nurturing to improve show-up rates." },
    ],
    faqs: [
      { q: "Do you work with brokers as well as developers?", a: "Yes, we work with developers, channel partners and property service businesses." },
    ],
  },
  {
    slug: "education",
    title: "Education & Training",
    short: "Admissions campaigns, brand building and enquiry nurturing for institutions and training businesses.",
    heroHeadline: "Growth strategies for admissions and enrolments.",
    intro:
      "We help schools, colleges, coaching institutes and training providers build credibility and run admissions campaigns that convert enquiries into enrolments.",
    challenges: ["Seasonal, competitive admissions cycles", "Parents and students comparing many options", "Slow counselling follow-up", "Low brand differentiation"],
    opportunities: ["Outcome-led brand storytelling", "Course-specific lead funnels", "Automated counselling follow-up", "Alumni and faculty content"],
    solutions: ["Institution brand positioning", "Admissions campaigns", "Course lead generation", "Counselling funnel automation", "Content and social presence"],
    services: ["brand-strategy", "lead-generation", "social-media-marketing", "marketing-automation"],
    useCases: [
      { title: "Admissions season", text: "Multi-channel campaigns timed to decision windows." },
      { title: "New course launch", text: "Positioning and lead generation for new programmes." },
      { title: "Enquiry nurturing", text: "WhatsApp and email sequences that guide applicants." },
    ],
    faqs: [{ q: "Do you support online training businesses?", a: "Yes — both campus-based institutions and online or hybrid training businesses." }],
  },
  {
    slug: "msme-manufacturing",
    title: "MSME & Manufacturing",
    short: "B2B positioning, lead generation and digital presence for MSMEs and manufacturers.",
    heroHeadline: "Modern growth marketing for MSMEs and manufacturers.",
    intro:
      "We help MSMEs and manufacturers move beyond referrals and trade fairs — building a credible brand and a structured B2B lead generation engine.",
    challenges: ["Over-dependence on referrals and distributors", "Limited digital presence", "Long B2B sales cycles", "Difficulty explaining technical value"],
    opportunities: ["B2B lead generation", "Credible digital brand", "Export and new-market entry", "Sales enablement content"],
    solutions: ["B2B brand positioning", "Go-to-market strategy", "LinkedIn and Google lead generation", "Product and capability content", "CRM-based nurturing"],
    services: ["marketing-consulting", "brand-strategy", "lead-generation", "marketing-automation"],
    useCases: [
      { title: "New market entry", text: "Go-to-market planning for new regions or segments." },
      { title: "Distributor acquisition", text: "Campaigns targeting dealers and channel partners." },
      { title: "B2B enquiry engine", text: "Search and LinkedIn campaigns for buyer enquiries." },
    ],
    faqs: [{ q: "Is digital marketing effective for B2B manufacturers?", a: "Yes, when it is built around buyer research behaviour and long sales cycles rather than consumer tactics." }],
  },
  {
    slug: "d2c-ecommerce",
    title: "D2C & E-commerce",
    short: "Brand building, performance marketing and retention for direct-to-consumer brands.",
    heroHeadline: "Build a D2C brand that grows profitably.",
    intro:
      "We help D2C and e-commerce brands balance brand building with performance — growing acquisition efficiently and increasing repeat purchase.",
    challenges: ["Rising customer acquisition costs", "Low repeat purchase", "Creative fatigue", "Marketplace dependence"],
    opportunities: ["Creative testing at scale", "Conversion optimisation", "Retention and lifecycle marketing", "Community-led brand"],
    solutions: ["D2C brand positioning", "Meta and Google performance campaigns", "Creative strategy", "Store conversion optimisation", "Retention and WhatsApp automation"],
    services: ["performance-marketing", "conversion-rate-optimisation", "growth-marketing", "marketing-automation"],
    useCases: [
      { title: "Product launch", text: "Launch creative, influencer and paid campaigns." },
      { title: "Profitable scaling", text: "Structured testing to scale winning audiences and creatives." },
      { title: "Repeat purchase", text: "Lifecycle flows that increase customer lifetime value." },
    ],
    faqs: [{ q: "Do you work with marketplace sellers?", a: "Yes, with a focus on building your own D2C channel alongside marketplaces." }],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    short: "Authority building, personal branding and lead generation for firms and consultants.",
    heroHeadline: "Turn expertise into a steady stream of clients.",
    intro:
      "We help consultants, firms and service providers translate expertise into visible authority — and authority into qualified client enquiries.",
    challenges: ["Reliance on word-of-mouth", "Expertise that's hard to communicate", "Partners with no time for marketing", "Long trust-building cycles"],
    opportunities: ["Personal branding for partners", "Thought-leadership content", "Consultation-led funnels", "Referral programme structure"],
    solutions: ["Firm positioning", "Partner personal branding", "Content marketing", "Consultation lead generation", "Nurture automation"],
    services: ["brand-strategy", "personal-branding", "content-marketing", "lead-generation"],
    useCases: [
      { title: "Authority building", text: "Content and personal branding for partners and leaders." },
      { title: "Practice launch", text: "Positioning and launch for new practices or offices." },
      { title: "Consultation funnel", text: "Campaigns and follow-up for consultation bookings." },
    ],
    faqs: [{ q: "Which professional services do you support?", a: "Consulting, legal, financial, healthcare and other expertise-led businesses." }],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

// ── Insights (placeholders — no published articles yet) ───────
export const insightCategories = [
  "Business Growth",
  "Branding & Positioning",
  "Digital Marketing",
  "Performance Marketing",
  "Lead Generation",
  "Growth Strategy",
  "AI in Marketing",
];

export const insightDrafts = [
  { category: "Business Growth", title: "Why more marketing isn't the same as more growth", text: "How to tell whether your business needs more activity — or a better growth system." },
  { category: "Branding & Positioning", title: "Positioning before promotion: getting the order right", text: "Why the clearest brands outgrow louder competitors." },
  { category: "Lead Generation", title: "From enquiries to qualified leads", text: "Practical steps to improve lead quality without cutting volume." },
];

// ── Case studies (structure only — real content to be supplied) ─
export const caseStudySlots = [
  { industry: "Real Estate & Property", services: ["Performance Marketing", "Lead Generation"] },
  { industry: "Education & Training", services: ["Brand Strategy", "Social Media Marketing"] },
  { industry: "D2C & E-commerce", services: ["Performance Marketing", "CRO"] },
];

export const differentiators = [
  { title: "Business-first strategy", text: "We start with your commercial goals, not a list of marketing tactics." },
  { title: "Integrated marketing capabilities", text: "Brand, digital, performance, growth and automation under one roof — working as one system." },
  { title: "Performance-led execution", text: "Every activity is planned against measurable outcomes and optimised continuously." },
  { title: "Data-driven decision-making", text: "Tracking, analytics and testing guide where we invest your time and budget." },
  { title: "AI-powered marketing systems", text: "We use AI and automation to move faster, personalise better and reduce manual work." },
  { title: "Transparent reporting & accountability", text: "Clear reporting on what's working, what isn't and what we're doing about it." },
];

export const challenges = [
  { icon: "eye-off", title: "Your brand isn't standing out.", text: "Customers see you as one more option, so price becomes the only conversation." },
  { icon: "filter", title: "You're struggling to generate quality leads.", text: "Enquiries arrive, but too few match the customers you actually want." },
  { icon: "activity", title: "Your marketing isn't delivering consistent results.", text: "Some months work, others do not, and no one can say exactly why." },
  { icon: "shuffle", title: "You're getting enquiries but not enough conversions.", text: "Opportunities leak between first contact, follow-up and the final decision." },
  { icon: "chart", title: "Your business growth has become unpredictable.", text: "Planning is hard when revenue depends on luck, referrals or one channel." },
  { icon: "hand", title: "Your marketing processes are still manual.", text: "Follow-ups, reports and campaigns depend on people remembering to do them." },
] as const;
