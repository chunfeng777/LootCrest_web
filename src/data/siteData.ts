export const COMPANY_INFO = {
  brandName: 'LootCrest',
  legalName: 'LootCrest LLC',
  domain: 'lootcrest.us',
  websiteUrl: 'https://lootcrest.us',
  email: 'info@lootcrest.us',
  phoneDisplay: '+1 (302) 592-5689',
  phoneHref: 'tel:+13025925689',
  addressLine1: '2240 E 12th Street, Suite 95',
  addressLine2: 'Casper, WY 82609, USA',
  fullAddress: '2240 E 12th Street, Suite 95, Casper, WY 82609, USA',
  jurisdiction: 'Wyoming, United States',
  copyrightYear: 2026,
};

export interface ServiceItem {
  id: string;
  number: string;
  category: 'Advisory' | 'Growth' | 'Experiential';
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  accent: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'strategic-consulting',
    number: '01',
    category: 'Advisory',
    title: 'Strategic & Growth Consulting',
    subtitle: 'Executive Advisory & Go-To-Market',
    description:
      'We partner with founders and executive teams to architect scalable business models, sharpen market positioning, and build disciplined go-to-market roadmaps.',
    deliverables: [
      'Go-to-Market (GTM) & Market Entry Strategy',
      'Competitive Intelligence & Positioning Audits',
      'Revenue Operations (RevOps) & Pricing Architecture',
      'Quarterly Executive Growth Advisory',
    ],
    accent: 'from-[#E6C27A]/25 to-[#C69742]/5',
  },
  {
    id: 'digital-marketing',
    number: '02',
    category: 'Growth',
    title: 'Digital Marketing & Performance',
    subtitle: 'Full-Funnel Acquisition & Demand Gen',
    description:
      'Data-driven omnichannel campaigns engineered to lower customer acquisition costs, accelerate qualified pipeline, and compound measurable return on ad spend.',
    deliverables: [
      'Paid Media Management (Google, LinkedIn, Meta)',
      'Technical SEO & High-Intent Content Engines',
      'Conversion Rate Optimization (CRO) & Landing Funnels',
      'B2B Account-Based Marketing (ABM)',
    ],
    accent: 'from-[#6366F1]/25 to-[#38BDF8]/5',
  },
  {
    id: 'experiential-events',
    number: '03',
    category: 'Experiential',
    title: 'Experiential Events & Activations',
    subtitle: 'Executive Summits & Brand Production',
    description:
      'End-to-end creative direction and turnkey production for flagship corporate conferences, product launches, trade show pavilions, and private VIP forums.',
    deliverables: [
      'Corporate Summits & Executive Roundtables',
      'Product Launch Experiences & Keynote Staging',
      'Trade Show Booth Design & Logistics Management',
      'Hybrid Broadcast & Live Audience Engagement',
    ],
    accent: 'from-[#F59E0B]/25 to-[#EC4899]/5',
  },
  {
    id: 'brand-creative',
    number: '04',
    category: 'Experiential',
    title: 'Brand Identity & Creative Studio',
    subtitle: 'Visual Systems & Digital Flagships',
    description:
      'Distinctive visual identities, architectural design systems, and bespoke digital flagship websites crafted to elevate brand authority and command market trust.',
    deliverables: [
      'Brand Architecture & Visual Identity Guidelines',
      'High-Conversion UI/UX & Web Engineering',
      'Executive Pitch Decks & Sales Enablement Kits',
      'Motion Design & Commercial Brand Films',
    ],
    accent: 'from-[#38BDF8]/25 to-[#818CF8]/5',
  },
  {
    id: 'pr-partnerships',
    number: '05',
    category: 'Advisory',
    title: 'PR, Comms & Partnerships',
    subtitle: 'Reputation, Media & Strategic Alliances',
    description:
      'Amplifying category leadership through earned media placements, executive thought leadership, strategic co-marketing alliances, and vetted creator partnerships.',
    deliverables: [
      'Press Strategy & Tier-1 Industry Media Relations',
      'Executive Thought Leadership & Ghostwriting',
      'B2B Co-Marketing & Brand Partnership Structuring',
      'Corporate Communications & Launch Narratives',
    ],
    accent: 'from-[#A855F7]/25 to-[#E6C27A]/5',
  },
  {
    id: 'analytics-automation',
    number: '06',
    category: 'Growth',
    title: 'Data Analytics & Automation',
    subtitle: 'Attribution, CRM & Lifecycle Systems',
    description:
      'Turning fragmented marketing data into executive clarity through unified attribution dashboards, automated CRM workflows, and high-retention customer journeys.',
    deliverables: [
      'Multi-Touch Attribution & Executive BI Dashboards',
      'CRM Architecture (HubSpot, Salesforce, Klaviyo)',
      'Automated Lifecycle & Lead Nurturing Sequences',
      'Cohort Retention & LTV Optimization',
    ],
    accent: 'from-[#10B981]/20 to-[#38BDF8]/5',
  },
];

export interface EngagementModel {
  id: string;
  badge: string;
  title: string;
  billingType: string;
  idealFor: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'project-based',
    badge: 'Fixed Scope',
    title: 'Strategic Project Engagement',
    billingType: 'Milestone-Based Commercial Agreement',
    idealFor: 'Brand launches, market entry, or website transformations',
    description:
      'Structured fixed-scope engagements with defined timelines, clear deliverables, and milestone invoicing tailored for pivotal corporate initiatives.',
    features: [
      'Dedicated Strategy Director & Creative Lead',
      'Comprehensive Discovery & Market Audit',
      'Defined 6–12 Week Delivery Roadmap',
      'Full IP Ownership Transfer Upon Completion',
    ],
  },
  {
    id: 'monthly-retainer',
    badge: 'Most Popular',
    title: 'Integrated Growth Retainer',
    billingType: 'Monthly Advisory & Execution Retainer',
    idealFor: 'Scaling B2B, SaaS & consumer brands seeking continuous growth',
    description:
      'An embedded senior team operating as your fractional marketing, consulting, and analytics department with weekly sprint reporting and KPI accountability.',
    features: [
      'Cross-Functional Consulting + Performance Team',
      'Always-On Paid Media, SEO & CRO Execution',
      'Live Executive Attribution & Pipeline Dashboard',
      'Bi-Weekly Strategy Reviews & Quarterly Planning',
    ],
    highlighted: true,
  },
  {
    id: 'event-production',
    badge: 'Turnkey Production',
    title: 'Full-Scale Event & Activation',
    billingType: 'Production Fee + Transparent Vendor Schedule',
    idealFor: 'Annual summits, trade shows, and flagship product unveils',
    description:
      'End-to-end conceptualization, spatial design, vendor coordination, attendee marketing, and on-site show calling for unforgettable corporate events.',
    features: [
      'Venue Sourcing, Spatial & Stage Design',
      'End-to-End Registration & Attendee Marketing',
      'AV Production, Lighting & Run-of-Show Direction',
      'Post-Event Media Kit & Pipeline Attribution',
    ],
  },
];

export interface CaseStudy {
  id: string;
  clientType: string;
  industry: string;
  title: string;
  metric: string;
  metricLabel: string;
  servicesUsed: string[];
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  gradient: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'northstar-cloud',
    clientType: 'Series B Enterprise SaaS',
    industry: 'B2B Cloud Infrastructure',
    title: 'Repositioning & Pipeline Acceleration for Enterprise Expansion',
    metric: '3.4×',
    metricLabel: 'Qualified Enterprise Pipeline',
    servicesUsed: ['Strategic Consulting', 'Digital Marketing', 'Analytics & CRM'],
    summary:
      'Rebuilt go-to-market positioning, enterprise ABM campaigns, and HubSpot attribution architecture across North America.',
    challenge:
      'Following rapid mid-market traction, the client struggled to penetrate Fortune 1000 accounts due to fragmented messaging and unattributed ad spend.',
    solution:
      'LootCrest conducted 28 buyer interviews, redesigned the category narrative, launched LinkedIn + search ABM clusters, and deployed multi-touch pipeline attribution.',
    outcomes: [
      '3.4× increase in sales-qualified enterprise opportunities within 2 quarters',
      '38% reduction in blended Customer Acquisition Cost (CAC)',
      '100% visibility from first-touch impression to closed-won ARR',
    ],
    gradient: 'from-[#E6C27A]/30 via-[#1E2438] to-[#0A0D16]',
  },
  {
    id: 'meridian-summit',
    clientType: 'Global FinTech & Commerce Forum',
    industry: 'Corporate Events & Activations',
    title: 'Turnkey Production for a 1,200-Attendee Executive Leadership Summit',
    metric: '96%',
    metricLabel: 'Attendee Satisfaction Score',
    servicesUsed: ['Experiential Events', 'Brand Identity', 'PR & Comms'],
    summary:
      'Architected the visual identity, stage design, VIP hospitality, and omnichannel registration campaign for an annual flagship conference.',
    challenge:
      'The organizer needed to elevate a regional trade gathering into a premier national executive summit under a tight 14-week production window.',
    solution:
      'We delivered unified architectural staging, a digital registration experience, executive speaker coaching, sponsor pavilions, and real-time press coverage.',
    outcomes: [
      'Sold-out attendance of 1,240 C-suite and VP-level delegates',
      '42% year-over-year growth in corporate sponsorship revenue',
      '18 earned industry media features and 2.1M post-event impressions',
    ],
    gradient: 'from-[#6366F1]/35 via-[#181C30] to-[#0A0D16]',
  },
  {
    id: 'verve-consumer',
    clientType: 'Direct-to-Consumer Wellness Brand',
    industry: 'Modern Retail & E-Commerce',
    title: 'Omnichannel Brand Refresh & High-Velocity Retail Launch',
    metric: '+184%',
    metricLabel: 'Year-over-Year Revenue Growth',
    servicesUsed: ['Brand Studio', 'Digital Marketing', 'Lifecycle Automation'],
    summary:
      'Elevated packaging, flagship web experience, paid social creative testing, and automated retention flows ahead of national retail rollout.',
    challenge:
      'Rising acquisition costs and dated digital touchpoints were capping repeat purchase rates and slowing wholesale buyer conversations.',
    solution:
      'LootCrest crafted a luxury minimalist visual system, rebuilt the storefront UX, instituted weekly creative testing sprints, and overhauled Klaviyo lifecycle flows.',
    outcomes: [
      '+184% YoY revenue growth with 4.2× blended ROAS on scaled spend',
      '+47% improvement in 90-day customer repeat purchase rate',
      'Secured placement across 140+ specialty retail doors nationwide',
    ],
    gradient: 'from-[#38BDF8]/30 via-[#162235] to-[#0A0D16]',
  },
  {
    id: 'apex-industrial',
    clientType: 'Advanced Manufacturing Group',
    industry: 'B2B Industrial & Logistics',
    title: 'Digital Modernization & Trade Show Lead Capture Ecosystem',
    metric: '$18.5M',
    metricLabel: 'Attributed Trade Show Pipeline',
    servicesUsed: ['Strategic Consulting', 'Experiential Events', 'Analytics'],
    summary:
      'Integrated physical trade show pavilion design with interactive digital demos and automated CRM follow-up sequences.',
    challenge:
      'High annual trade show budgets were yielding inconsistent lead follow-up and zero visibility into downstream sales conversion.',
    solution:
      'We redesigned the modular exhibition pavilion, built tablet-based ROI calculators integrated directly with Salesforce, and automated post-show executive briefings.',
    outcomes: [
      '$18.5M in qualified commercial pipeline generated across 3 major expos',
      '4.8× faster sales follow-up speed (under 2 hours post-booth scan)',
      'Adopted as the global exhibition playbook across 4 business units',
    ],
    gradient: 'from-[#C69742]/30 via-[#241E18] to-[#0A0D16]',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Audit',
    duration: 'Weeks 1–2',
    description:
      'Deep-dive commercial audit covering market positioning, historical funnel analytics, stakeholder alignment, and unit economics.',
  },
  {
    step: '02',
    title: 'Strategic Blueprint',
    duration: 'Weeks 3–4',
    description:
      'We deliver an executive roadmap detailing target audiences, creative direction, channel architecture, event milestones, and KPIs.',
  },
  {
    step: '03',
    title: 'Precision Execution',
    duration: 'Ongoing Sprints',
    description:
      'Our strategists, designers, media buyers, and event producers launch campaigns, brand assets, and live activations in synchronized sprints.',
  },
  {
    step: '04',
    title: 'Attribution & Scale',
    duration: 'Continuous',
    description:
      'Live executive dashboards track pipeline impact, ROAS, and event ROI—compounding what works and eliminating wasted spend.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What types of organizations does LootCrest LLC work with?',
    answer:
      'LootCrest LLC serves B2B enterprises, venture-backed technology companies, modern consumer brands, and professional organizations across the United States and international markets.',
  },
  {
    question: 'How are consulting, marketing, and event engagements structured?',
    answer:
      'Every client engagement begins with a formal Master Services Agreement (MSA) and Statement of Work (SOW). Depending on scope, we operate on fixed-milestone project agreements, monthly retainers, or turnkey event production schedules, billed via standard corporate ACH/wire invoicing.',
  },
  {
    question: 'Can we engage LootCrest for a single discipline such as events or consulting?',
    answer:
      'Yes. While many clients leverage our integrated model combining strategy, marketing, and experiential events, each practice area can be engaged independently to complement your internal team.',
  },
  {
    question: 'Where is LootCrest LLC headquartered and registered?',
    answer:
      'LootCrest LLC is a Wyoming Limited Liability Company with its registered and operating address at 2240 E 12th Street, Suite 95, Casper, WY 82609, USA. Our team works seamlessly with clients nationwide and remotely across time zones.',
  },
];

export const MARQUEE_ITEMS = [
  'Strategic Growth Consulting',
  'Performance Marketing',
  'Experiential Event Production',
  'Brand Identity Systems',
  'Executive Communications & PR',
  'Marketing Automation & CRM',
  'Go-To-Market Architecture',
  'Trade Show Pavilions',
  'Conversion Rate Optimization',
  'B2B Revenue Operations',
];
