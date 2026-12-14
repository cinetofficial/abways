export type FAQ = { q: string; a: string };

export type Pillar = {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  focus: string;
  offerings: string[];
  icon: "compass" | "megaphone" | "target" | "trending" | "bot";
  pages: string[]; // service slugs
};

export type Service = {
  slug: string;
  pillar: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroText: string;
  intro: string;
  problems: string[];
  capabilities: { title: string; text: string }[];
  deliverables: string[];
  outcomes: string[];
  faqs: FAQ[];
};

export const pillars: Pillar[] = [
  {
    id: "brand-strategy-consulting",
    number: "01",
    title: "Brand Strategy & Consulting",
    short: "Define your position. Build a brand the market remembers.",
    description:
      "Clarify where you compete, what makes you different and how you enter and win your market.",
    focus:
      "Helping businesses define their positioning, build differentiated brands and develop effective market-entry and growth strategies.",
    offerings: [
      "Business & Marketing Consulting",
      "Brand Strategy & Positioning",
      "Brand Identity & Communication",
      "Market & Competitor Research",
      "Go-to-Market Strategy",
      "Brand Development",
    ],
    icon: "compass",
    pages: ["brand-strategy", "marketing-consulting"],
  },
  {
    id: "digital-marketing-brand-building",
    number: "02",
    title: "Digital Marketing & Brand Building",
    short: "Build awareness, engagement and lasting customer relationships.",
    description:
      "Strategic digital communication that grows your presence and keeps your brand top of mind.",
    focus:
      "Building brand awareness, engagement, market presence and customer relationships through strategic digital communication.",
    offerings: ["Social Media Marketing", "Content Marketing", "Creative Design & Video", "Personal Branding"],
    icon: "megaphone",
    pages: ["digital-marketing", "social-media-marketing", "content-marketing", "personal-branding"],
  },
  {
    id: "performance-marketing-lead-generation",
    number: "03",
    title: "Performance Marketing & Lead Generation",
    short: "Turn ad spend into qualified enquiries and customers.",
    description:
      "Data-driven campaigns, funnels and conversion optimisation built to acquire customers efficiently.",
    focus:
      "Generating qualified leads, acquiring customers and improving marketing conversion performance.",
    offerings: [
      "Meta Ads",
      "Google Ads",
      "Lead Generation",
      "Funnel Strategy",
      "Conversion Rate Optimisation (incl. Landing Page Optimisation)",
    ],
    icon: "target",
    pages: ["performance-marketing", "lead-generation", "conversion-rate-optimisation"],
  },
  {
    id: "growth-marketing-revenue-consulting",
    number: "04",
    title: "Growth Marketing & Revenue Consulting",
    short: "Improve acquisition, conversion, retention and revenue.",
    description:
      "Connect marketing to commercial outcomes with growth strategy, analytics and customer journey design.",
    focus:
      "Helping businesses improve customer acquisition, conversion, retention and overall revenue performance.",
    offerings: [
      "Growth Strategy",
      "Customer Acquisition Strategy",
      "Revenue Growth Consulting",
      "Customer Journey Optimisation",
      "Marketing Analytics",
      "Retention & Engagement Strategy",
    ],
    icon: "trending",
    pages: ["growth-marketing", "revenue-growth-consulting"],
  },
  {
    id: "ai-marketing-automation",
    number: "05",
    title: "AI-Powered Marketing & Automation",
    short: "Use AI, automation and data to grow more efficiently.",
    description:
      "Intelligent workflows that capture, nurture and convert leads — with less manual effort and better visibility.",
    focus:
      "Using AI, automation and data to improve marketing efficiency, lead management and customer engagement.",
    offerings: [
      "AI-Assisted Marketing",
      "Marketing Workflow Automation",
      "Lead Nurturing Automation",
      "WhatsApp Marketing Automation",
      "CRM-Based Marketing",
      "Campaign Intelligence & Reporting",
    ],
    icon: "bot",
    pages: ["ai-marketing-automation", "marketing-automation"],
  },
];

const commonFaq: FAQ = {
  q: "How do we get started?",
  a: "Book a growth strategy call or request a business growth audit. We start by understanding your business, market and goals before recommending a scope.",
};

export const services: Service[] = [
  // ── Pillar 01 ─────────────────────────────────────────────
  {
    slug: "brand-strategy",
    pillar: "brand-strategy-consulting",
    title: "Brand Strategy & Positioning",
    metaTitle: "Brand Strategy & Positioning Agency",
    metaDescription:
      "Brand strategy consulting, positioning and identity services that help businesses stand apart and grow. ABWAYS — Business Growth Agency.",
    heroHeadline: "Build a brand your market chooses first.",
    heroText:
      "Define who you serve, why you are different and how you show up — so every rupee of marketing works harder.",
    intro:
      "Strong brands are built on clear strategic choices. We help you define your positioning, value proposition, identity and messaging, then turn them into a brand system your team can use consistently.",
    problems: [
      "Customers can't tell how you are different from competitors.",
      "Messaging changes from one channel or salesperson to the next.",
      "Your visual identity no longer reflects where the business is going.",
      "You compete on price because the value isn't clear.",
    ],
    capabilities: [
      { title: "Brand Strategy & Positioning", text: "Market position, audience definition, value proposition and differentiation." },
      { title: "Brand Identity & Communication", text: "Name, visual identity direction, tone of voice and core messaging." },
      { title: "Market & Competitor Research", text: "Structured research into customers, competitors and category dynamics." },
      { title: "Brand Development", text: "Guidelines and assets that roll the brand out across every touchpoint." },
    ],
    deliverables: [
      "Brand positioning statement",
      "Audience and customer personas",
      "Competitor landscape review",
      "Messaging framework and tone of voice",
      "Brand identity direction and guidelines",
      "Brand rollout plan",
    ],
    outcomes: [
      "A clear, defensible market position",
      "Consistent communication across channels",
      "Stronger recall and perceived value",
      "A foundation for more effective marketing",
    ],
    faqs: [
      { q: "Do you design logos and identities?", a: "Yes. Brand identity is part of our brand strategy work, always guided by positioning first." },
      { q: "Is brand strategy only for new businesses?", a: "No. Established businesses often need repositioning as they enter new markets, launch new offers or scale." },
      commonFaq,
    ],
  },
  {
    slug: "marketing-consulting",
    pillar: "brand-strategy-consulting",
    title: "Business & Marketing Consulting",
    metaTitle: "Business & Marketing Consulting | Go-to-Market Strategy",
    metaDescription:
      "Business and marketing consulting, go-to-market strategy and growth planning for startups, MSMEs and established businesses.",
    heroHeadline: "Strategic marketing advice built around your business goals.",
    heroText:
      "Get a clear marketing and go-to-market roadmap — grounded in your market, your numbers and your stage of growth.",
    intro:
      "We work alongside founders and leadership teams to connect business objectives with marketing decisions: where to play, how to enter, which channels to prioritise and how to measure progress.",
    problems: [
      "Marketing activity without a clear strategy behind it.",
      "Uncertainty about which channels and markets to prioritise.",
      "Launching a product or entering a market without a plan.",
      "Budgets spread too thin to produce meaningful results.",
    ],
    capabilities: [
      { title: "Business & Marketing Consulting", text: "Advisory support for marketing priorities, budgets and team structure." },
      { title: "Go-to-Market Strategy", text: "Target segments, offer, pricing communication, channels and launch plan." },
      { title: "Market & Competitor Research", text: "Evidence-based insight to inform strategic decisions." },
      { title: "Marketing Planning", text: "Quarterly and annual marketing plans tied to business goals." },
    ],
    deliverables: [
      "Marketing audit and opportunity assessment",
      "Go-to-market plan",
      "Channel and budget allocation recommendations",
      "KPI framework and reporting structure",
      "90-day action roadmap",
    ],
    outcomes: [
      "Focused marketing investment",
      "Clear priorities for your team",
      "Measurable goals and accountability",
      "Faster, better-informed decisions",
    ],
    faqs: [
      { q: "Do you also execute the plan?", a: "Yes. Our consulting can be advisory-only or combined with execution across our service pillars." },
      { q: "Who is consulting best suited for?", a: "Founders, business owners and marketing leaders who need strategic clarity before scaling spend." },
      commonFaq,
    ],
  },
  // ── Pillar 02 ─────────────────────────────────────────────
  {
    slug: "digital-marketing",
    pillar: "digital-marketing-brand-building",
    title: "Digital Marketing & Brand Building",
    metaTitle: "Digital Marketing Agency | Brand Building",
    metaDescription:
      "Integrated digital marketing that builds awareness, engagement and customer relationships. Strategy-led execution from ABWAYS.",
    heroHeadline: "Digital marketing that builds brands, not just posts.",
    heroText:
      "Integrated digital communication designed around business outcomes — awareness, trust, engagement and demand.",
    intro:
      "We plan and run digital marketing as a connected system: strategy, content, creative, social and campaigns working together to grow your market presence.",
    problems: [
      "Activity across channels with no shared strategy.",
      "Content that gets views but doesn't build demand.",
      "Inconsistent brand presentation online.",
      "No clear link between digital efforts and business results.",
    ],
    capabilities: [
      { title: "Social Media Marketing", text: "Platform strategy, content calendars, community and paid amplification." },
      { title: "Content Marketing", text: "Content that educates, builds authority and supports the sales cycle." },
      { title: "Creative Design & Video", text: "Campaign creatives, brand visuals and short-form video." },
      { title: "Personal Branding", text: "Founder and leadership visibility that builds trust for the business." },
    ],
    deliverables: [
      "Digital marketing strategy",
      "Channel plan and content calendar",
      "Creative and video production",
      "Monthly performance reporting",
    ],
    outcomes: ["Stronger brand awareness", "Higher-quality engagement", "Consistent market presence", "A pipeline of warmer prospects"],
    faqs: [
      { q: "Which platforms do you work on?", a: "We recommend platforms based on where your customers are — typically Instagram, Facebook, LinkedIn and YouTube." },
      commonFaq,
    ],
  },
  {
    slug: "social-media-marketing",
    pillar: "digital-marketing-brand-building",
    title: "Social Media Marketing",
    metaTitle: "Social Media Marketing Agency",
    metaDescription:
      "Strategic social media marketing for brand awareness, engagement and enquiries — planned around your business goals.",
    heroHeadline: "Social media with a business purpose.",
    heroText: "Build an audience that recognises, trusts and chooses your brand.",
    intro:
      "We create platform-specific social strategies, content and campaigns that strengthen your brand and support customer acquisition — not just fill a posting calendar.",
    problems: [
      "Posting regularly with little impact on enquiries.",
      "No defined content pillars or brand voice.",
      "Low engagement and stagnant follower growth.",
      "Organic and paid social working in isolation.",
    ],
    capabilities: [
      { title: "Platform Strategy", text: "Where to show up, what to say and how often." },
      { title: "Content & Creative", text: "Posts, carousels, reels and stories in your brand voice." },
      { title: "Community Management", text: "Engagement routines that turn followers into conversations." },
      { title: "Paid Amplification", text: "Boosting the right content to the right audience." },
    ],
    deliverables: ["Social media strategy", "Monthly content calendar", "Creative production", "Community management", "Performance reports"],
    outcomes: ["Consistent, on-brand presence", "Growing, relevant audience", "More conversations and enquiries", "Clear performance visibility"],
    faqs: [
      { q: "Do you create the content?", a: "Yes — strategy, copy, design and short-form video are produced by our team." },
      commonFaq,
    ],
  },
  {
    slug: "content-marketing",
    pillar: "digital-marketing-brand-building",
    title: "Content Marketing",
    metaTitle: "Content Marketing Services",
    metaDescription:
      "Content marketing services that build authority, educate buyers and support your sales process.",
    heroHeadline: "Content that earns attention and builds trust.",
    heroText: "Educate your market, demonstrate expertise and move buyers closer to a decision.",
    intro:
      "We plan and produce useful, experience-led content — articles, guides, videos and social content — mapped to your customer journey and business goals.",
    problems: [
      "Generic content that doesn't reflect real expertise.",
      "No plan connecting content to the buying journey.",
      "Sales teams lacking material to nurture prospects.",
      "Inconsistent publishing with little measurable value.",
    ],
    capabilities: [
      { title: "Content Strategy", text: "Topics, formats and distribution mapped to audience needs." },
      { title: "Editorial Production", text: "Articles, guides, case narratives and newsletters." },
      { title: "Video & Visual Content", text: "Explainers, short-form video and visual storytelling." },
      { title: "Distribution", text: "Getting content in front of the right audience across channels." },
    ],
    deliverables: ["Content strategy and pillars", "Editorial calendar", "Content production", "Distribution plan", "Content performance reports"],
    outcomes: ["Recognised expertise", "Better-informed prospects", "Assets that support sales", "Compounding brand value"],
    faqs: [commonFaq],
  },
  {
    slug: "personal-branding",
    pillar: "digital-marketing-brand-building",
    title: "Personal Branding",
    metaTitle: "Personal Branding for Founders & Leaders",
    metaDescription:
      "Personal branding for founders, business leaders and professionals — build credibility that grows your business.",
    heroHeadline: "Your reputation is a growth asset. Build it deliberately.",
    heroText: "Help founders and leaders become visible, credible voices in their industry.",
    intro:
      "We help founders, leaders and professionals define their narrative, build a consistent presence and share expertise in a way that strengthens the business.",
    problems: [
      "Leadership expertise that stays invisible online.",
      "No time to plan or create content consistently.",
      "Unclear personal narrative or positioning.",
      "Missed opportunities for trust-led business growth.",
    ],
    capabilities: [
      { title: "Personal Positioning", text: "Define your expertise, audience and point of view." },
      { title: "Profile Optimisation", text: "LinkedIn and social profiles that convert visitors." },
      { title: "Thought-Leadership Content", text: "Posts, articles and video in your authentic voice." },
      { title: "Visibility Planning", text: "Speaking, PR and collaboration opportunities." },
    ],
    deliverables: ["Personal brand strategy", "Profile optimisation", "Content calendar and ghostwriting", "Monthly visibility review"],
    outcomes: ["Stronger professional credibility", "Wider industry network", "Inbound opportunities", "Trust that transfers to the business"],
    faqs: [commonFaq],
  },
  // ── Pillar 03 ─────────────────────────────────────────────
  {
    slug: "performance-marketing",
    pillar: "performance-marketing-lead-generation",
    title: "Performance Marketing",
    metaTitle: "Performance Marketing Agency | Meta Ads & Google Ads",
    metaDescription:
      "Performance marketing agency for Meta Ads and Google Ads. Data-driven campaigns that generate qualified enquiries and measurable growth.",
    heroHeadline: "Turn ad spend into measurable business growth.",
    heroText:
      "Reach the right audience, generate qualified enquiries and improve campaign performance through data-driven advertising strategies.",
    intro:
      "We plan, launch and optimise paid campaigns across Meta and Google — connecting audience targeting, creative strategy, funnels and conversion optimisation into one accountable system.",
    problems: [
      "Ad spend rising while lead quality falls.",
      "Campaigns optimised for clicks, not customers.",
      "Creative fatigue and inconsistent results.",
      "No clear view of cost per qualified lead or ROI.",
    ],
    capabilities: [
      { title: "Meta Advertising", text: "Facebook and Instagram campaigns for awareness, leads and sales." },
      { title: "Google Advertising", text: "Search, Performance Max, Display and YouTube campaigns." },
      { title: "Campaign Strategy", text: "Objectives, budgets, structure and testing roadmap." },
      { title: "Audience Targeting", text: "Segments, lookalikes, remarketing and exclusions." },
      { title: "Creative Strategy", text: "Ad concepts and messaging built to test and learn." },
      { title: "Funnel Strategy", text: "Matching offers and journeys to each stage of intent." },
      { title: "Conversion Rate Optimisation", text: "Including landing page optimisation, to convert more of your traffic." },
      { title: "Analytics & Reporting", text: "Tracking setup and transparent performance reporting." },
    ],
    deliverables: [
      "Campaign strategy and media plan",
      "Account and tracking setup",
      "Ad creative and copy",
      "Ongoing optimisation and testing",
      "Weekly / monthly performance reports",
    ],
    outcomes: ["More qualified enquiries", "Lower cost per acquisition", "Clear ROI visibility", "Scalable, repeatable campaigns"],
    faqs: [
      { q: "What budget do I need?", a: "It depends on your market and goals. We recommend a budget during strategy — we do not publish fixed pricing." },
      { q: "Do you handle landing pages?", a: "Yes, landing page optimisation is part of our Conversion Rate Optimisation service." },
      commonFaq,
    ],
  },
  {
    slug: "lead-generation",
    pillar: "performance-marketing-lead-generation",
    title: "Lead Generation",
    metaTitle: "Lead Generation Agency | B2B & Business Lead Generation",
    metaDescription:
      "Lead generation services for B2B and B2C businesses — campaigns, funnels and follow-up systems that deliver qualified enquiries.",
    heroHeadline: "A predictable flow of qualified leads.",
    heroText: "Build lead generation systems that attract the right prospects — and hand them to sales ready to talk.",
    intro:
      "We design end-to-end lead generation: offer, targeting, campaigns, capture, qualification and handover — so your pipeline becomes predictable rather than seasonal.",
    problems: [
      "Lead volume that rises and falls unpredictably.",
      "Plenty of enquiries, but few qualified prospects.",
      "Leads lost between marketing and sales.",
      "No visibility into which sources produce customers.",
    ],
    capabilities: [
      { title: "Lead Offer Design", text: "Lead magnets, consultations and offers that attract the right buyers." },
      { title: "Multi-channel Campaigns", text: "Meta, Google and LinkedIn campaigns built for lead capture." },
      { title: "Funnel Strategy", text: "Journeys that qualify and warm up prospects." },
      { title: "Lead Management", text: "CRM capture, routing, follow-up and nurturing." },
    ],
    deliverables: ["Lead generation strategy", "Campaign setup and management", "Lead capture forms and pages", "CRM integration and routing", "Lead quality reporting"],
    outcomes: ["Consistent pipeline", "Higher lead-to-customer rates", "Faster sales follow-up", "Source-level ROI visibility"],
    faqs: [
      { q: "Do you do B2B lead generation?", a: "Yes, for both B2B and B2C businesses, with strategy tailored to sales cycle length." },
      commonFaq,
    ],
  },
  {
    slug: "conversion-rate-optimisation",
    pillar: "performance-marketing-lead-generation",
    title: "Conversion Rate Optimisation",
    metaTitle: "Conversion Rate Optimisation Services (CRO)",
    metaDescription:
      "Conversion rate optimisation services, including landing page optimisation, to turn more visitors into enquiries and customers.",
    heroHeadline: "Convert more of the traffic you already pay for.",
    heroText: "Find what stops visitors from acting — and fix it with evidence, not guesswork.",
    intro:
      "Our CRO practice analyses user behaviour, funnels and pages to remove friction and improve conversion. Landing page optimisation is delivered as part of this service.",
    problems: [
      "Good traffic, disappointing enquiry rates.",
      "Landing pages that don't match ad intent.",
      "Long or confusing forms and checkouts.",
      "Design decisions made on opinion, not data.",
    ],
    capabilities: [
      { title: "Conversion Audit", text: "Analytics, heatmaps and funnel analysis to find drop-off points." },
      { title: "Landing Page Optimisation", text: "Message-match, structure, proof and CTA improvements." },
      { title: "Form & Journey Optimisation", text: "Reducing friction across forms, flows and checkouts." },
      { title: "Experimentation", text: "Structured A/B testing and iteration." },
    ],
    deliverables: ["CRO audit and hypothesis backlog", "Landing page recommendations and builds", "A/B test plans", "Conversion reporting"],
    outcomes: ["Higher conversion rates", "Lower cost per lead", "Better user experience", "A culture of evidence-based decisions"],
    faqs: [
      { q: "Is landing page optimisation a separate service?", a: "No — it is included within Conversion Rate Optimisation." },
      commonFaq,
    ],
  },
  // ── Pillar 04 ─────────────────────────────────────────────
  {
    slug: "growth-marketing",
    pillar: "growth-marketing-revenue-consulting",
    title: "Growth Marketing",
    metaTitle: "Growth Marketing Agency | Customer Acquisition Strategy",
    metaDescription:
      "Growth marketing and customer acquisition strategy across the full funnel — acquisition, activation, retention and revenue.",
    heroHeadline: "Growth marketing across the whole customer journey.",
    heroText: "Acquire, convert and retain customers with a structured, experiment-led growth strategy.",
    intro:
      "Growth marketing connects every stage of the customer lifecycle. We identify your biggest growth levers, run focused experiments and scale what works.",
    problems: [
      "Acquisition costs rising faster than revenue.",
      "Customers who buy once and never return.",
      "Disconnected teams owning different parts of the funnel.",
      "No single view of what drives growth.",
    ],
    capabilities: [
      { title: "Growth Strategy", text: "Growth model, levers and prioritised roadmap." },
      { title: "Customer Acquisition Strategy", text: "Channel mix and acquisition economics." },
      { title: "Customer Journey Optimisation", text: "Mapping and improving every touchpoint." },
      { title: "Retention & Engagement", text: "Lifecycle communication that increases repeat value." },
    ],
    deliverables: ["Growth audit", "Growth model and roadmap", "Experiment backlog", "Lifecycle and retention plan", "Growth dashboard"],
    outcomes: ["Efficient acquisition", "Higher retention and lifetime value", "Focused, data-backed priorities", "Sustainable growth momentum"],
    faqs: [commonFaq],
  },
  {
    slug: "revenue-growth-consulting",
    pillar: "growth-marketing-revenue-consulting",
    title: "Revenue Growth Consulting",
    metaTitle: "Revenue Growth Consulting",
    metaDescription:
      "Revenue growth consulting that aligns marketing, sales and customer experience to improve conversion and revenue performance.",
    heroHeadline: "Align marketing and sales around revenue.",
    heroText: "Diagnose where revenue leaks and build the systems to capture it.",
    intro:
      "We look at your full revenue engine — demand, conversion, sales process, pricing communication and retention — and build a plan to improve performance at each stage.",
    problems: [
      "Marketing and sales working toward different goals.",
      "Revenue plateaus despite growing marketing activity.",
      "Unclear funnel metrics and forecasting.",
      "Low conversion between enquiry and sale.",
    ],
    capabilities: [
      { title: "Revenue Diagnostics", text: "Funnel and pipeline analysis to locate revenue leaks." },
      { title: "Sales & Marketing Alignment", text: "Shared definitions, handovers and goals." },
      { title: "Marketing Analytics", text: "Dashboards that connect activity to revenue." },
      { title: "Retention Strategy", text: "Increasing repeat business and customer value." },
    ],
    deliverables: ["Revenue engine assessment", "Funnel metrics framework", "Alignment playbook", "Revenue growth roadmap"],
    outcomes: ["Improved enquiry-to-sale conversion", "Predictable revenue planning", "Aligned teams", "Better use of marketing investment"],
    faqs: [commonFaq],
  },
  // ── Pillar 05 ─────────────────────────────────────────────
  {
    slug: "ai-marketing-automation",
    pillar: "ai-marketing-automation",
    title: "AI-Powered Marketing",
    metaTitle: "AI Marketing Automation Agency",
    metaDescription:
      "AI-assisted marketing, campaign intelligence and automation that improve marketing efficiency and customer engagement.",
    heroHeadline: "Market smarter with AI.",
    heroText: "Use AI to plan faster, personalise better and understand campaign performance in real time.",
    intro:
      "We apply AI practically across your marketing — research, content assistance, audience insight, campaign intelligence and reporting — always guided by strategy and human judgement.",
    problems: [
      "Teams spending hours on repetitive marketing tasks.",
      "Slow reporting and delayed decisions.",
      "Generic communication that ignores customer context.",
      "Uncertainty about how to use AI responsibly.",
    ],
    capabilities: [
      { title: "AI-Assisted Marketing", text: "AI support for research, ideation, content and creative testing." },
      { title: "Campaign Intelligence & Reporting", text: "Automated dashboards and performance insights." },
      { title: "Personalisation", text: "Segment-specific messaging at scale." },
      { title: "AI Enablement", text: "Workflows and guidelines for your team to use AI well." },
    ],
    deliverables: ["AI opportunity assessment", "AI-assisted workflows", "Reporting dashboards", "Team guidelines"],
    outcomes: ["Faster execution", "Better insight", "More relevant communication", "Higher marketing efficiency"],
    faqs: [
      { q: "Will AI replace our marketing team?", a: "No. We use AI to make teams faster and better informed, with strategy and quality led by people." },
      commonFaq,
    ],
  },
  {
    slug: "marketing-automation",
    pillar: "ai-marketing-automation",
    title: "Marketing Automation",
    metaTitle: "Marketing Workflow & Lead Nurturing Automation",
    metaDescription:
      "Marketing workflow automation, lead nurturing, WhatsApp marketing automation and CRM-based marketing.",
    heroHeadline: "Never let a good lead go cold.",
    heroText: "Automate lead capture, follow-up and nurturing across WhatsApp, email and CRM.",
    intro:
      "We design and implement automation that responds instantly, nurtures consistently and gives your sales team full visibility of every lead.",
    problems: [
      "Leads waiting hours or days for a response.",
      "Manual follow-up that depends on individuals.",
      "Leads scattered across spreadsheets and inboxes.",
      "No structured nurturing for prospects not ready to buy.",
    ],
    capabilities: [
      { title: "Marketing Workflow Automation", text: "Automated routing, alerts, tasks and handovers." },
      { title: "Lead Nurturing Automation", text: "Sequenced communication based on stage and behaviour." },
      { title: "WhatsApp Marketing Automation", text: "Instant responses, reminders and nurture flows." },
      { title: "CRM-Based Marketing", text: "Segmented campaigns driven by CRM data." },
    ],
    deliverables: ["Automation blueprint", "CRM setup and integration", "Nurture sequences", "WhatsApp flows", "Lead tracking dashboard"],
    outcomes: ["Faster response times", "Higher lead conversion", "Less manual work", "Complete lead visibility"],
    faqs: [
      { q: "Which CRM do you work with?", a: "We recommend and integrate a CRM that fits your team and existing systems." },
      commonFaq,
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getPillar = (id: string) => pillars.find((p) => p.id === id);
export const servicesForPillar = (id: string) => services.filter((s) => s.pillar === id);

export const approach = [
  { n: "01", title: "Understand", text: "Business discovery, growth audit and opportunity assessment." },
  { n: "02", title: "Strategise", text: "Develop the marketing and business growth roadmap." },
  { n: "03", title: "Execute", text: "Launch campaigns, implement marketing systems and execute growth initiatives." },
  { n: "04", title: "Optimise", text: "Measure results, analyse performance and continuously improve." },
];

export const growthOS = [
  {
    n: "01",
    title: "Discover",
    text: "Understand the business, market, customers and growth opportunities.",
    questions: ["Who are your most valuable customers, and why do they buy?", "Where is the market moving, and who is winning?", "What is working today, and what is wasted?"],
    get: ["Business and market diagnosis", "Customer and competitor insight", "Prioritised growth opportunities"],
  },
  {
    n: "02",
    title: "Position",
    text: "Build the brand strategy, offer, differentiation and positioning.",
    questions: ["What makes you the obvious choice for the right customer?", "Is the offer easy to understand and easy to buy?", "Does every touchpoint say the same thing?"],
    get: ["Positioning and messaging framework", "Offer and value proposition", "Brand identity direction"],
  },
  {
    n: "03",
    title: "Attract",
    text: "Use content, campaigns and customer acquisition strategies to attract the right audience.",
    questions: ["Which channels reach your best-fit buyers?", "What content earns attention and trust?", "How much should you invest, and where?"],
    get: ["Acquisition and channel plan", "Content and campaign engine", "Paid media programmes"],
  },
  {
    n: "04",
    title: "Convert",
    text: "Optimise funnels, lead management and customer journeys to convert opportunities into customers.",
    questions: ["Where do prospects drop out of the journey?", "How fast and how well are leads followed up?", "What would make saying yes easier?"],
    get: ["Funnel and CRO improvements", "Lead management process", "Customer journey fixes"],
  },
  {
    n: "05",
    title: "Scale",
    text: "Measure performance, automate processes and scale what works.",
    questions: ["Which activities reliably produce revenue?", "What can be automated without losing quality?", "Where should the next rupee of budget go?"],
    get: ["Analytics and reporting system", "Marketing and lead automation", "Scale plan for proven programmes"],
  },
];
