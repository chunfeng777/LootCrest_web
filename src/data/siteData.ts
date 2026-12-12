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
  naicsSummary: 'Marketing Consulting · Digital Advertising · Corporate Event Management',
  copyrightYear: 2026,
};

export interface PracticeRoadmapPhase {
  phase: string;
  timeframe: string;
  focus: string;
  outputs: string[];
}

export interface PracticeArea {
  id: string;
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  overview: string;
  whoItIsFor: string[];
  typicalTimeline: string;
  primaryKPI: string;
  deliverables: string[];
  roadmap: PracticeRoadmapPhase[];
  relatedCaseId: string;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'business-consulting',
    number: '01',
    tag: 'Advisory Practice',
    title: 'Business & Go-To-Market Consulting',
    subtitle: 'Market Research, Positioning & Commercial Roadmaps',
    summary:
      'We help executive teams validate new markets, refine pricing and packaging, sharpen competitive differentiation, and translate commercial targets into disciplined quarterly execution plans.',
    overview:
      'Sustainable commercial expansion starts with clarity. Our Business & Go-To-Market Consulting practice equips founders, CROs, and operating teams with primary buyer research, competitive benchmarks, pricing architecture, and executable market-entry playbooks—eliminating guesswork before capital is deployed into marketing or sales.',
    whoItIsFor: [
      'B2B companies launching a new product line or entering North American enterprise segments',
      'Organizations experiencing stalled win rates or downward pricing pressure',
      'Leadership teams preparing quarterly or annual commercial growth plans',
    ],
    typicalTimeline: '4–8 Weeks / Quarterly Retainer',
    primaryKPI: 'Market Penetration & Sales Velocity',
    deliverables: [
      'Market Entry & Competitive Landscape Reports',
      'B2B Pricing, Packaging & Offer Architecture',
      'Ideal Customer Profile (ICP) & Positioning Playbooks',
      'Quarterly Go-To-Market & Revenue Operations Roadmaps',
    ],
    roadmap: [
      {
        phase: 'Discovery & Buyer Interviews',
        timeframe: 'Weeks 1–2',
        focus: 'Stakeholder alignment, historical funnel audit, and structured customer/prospect interviews.',
        outputs: ['Commercial Diagnostic Memo', 'Win/Loss & Buyer Insight Synthesis'],
      },
      {
        phase: 'Positioning & Pricing Model',
        timeframe: 'Weeks 3–5',
        focus: 'Competitive whitespace mapping, tiered packaging architecture, and core messaging matrix.',
        outputs: ['ICP & Messaging Playbook', 'Pricing & Packaging Framework'],
      },
      {
        phase: 'Execution Blueprint',
        timeframe: 'Weeks 6–8',
        focus: 'Channel budget modeling, quarterly OKR alignment, and executive handoff workshop.',
        outputs: ['90-Day Go-To-Market Roadmap', 'Executive KPI Scorecard'],
      },
    ],
    relatedCaseId: 'northstar-cloud',
  },
  {
    id: 'digital-marketing',
    number: '02',
    tag: 'Growth Practice',
    title: 'Digital Marketing & Lead Generation',
    subtitle: 'Paid Acquisition, Search & Conversion Optimization',
    summary:
      'Full-funnel digital marketing programs built to lower acquisition costs, generate qualified B2B sales pipeline, and provide clear monthly return-on-investment attribution.',
    overview:
      'Our Digital Marketing & Lead Generation practice manages high-intent acquisition programs across search, LinkedIn, Meta, and organic SEO. Rather than optimizing for vanity impressions, we connect ad accounts directly to your CRM so every campaign dollar is measured against qualified demos, pipeline value, and closed revenue.',
    whoItIsFor: [
      'B2B SaaS and service firms seeking predictable, sales-qualified lead flow',
      'Consumer and retail brands scaling paid acquisition with disciplined ROAS targets',
      'Marketing leaders needing a senior execution partner with transparent attribution',
    ],
    typicalTimeline: 'Ongoing Monthly Retainer',
    primaryKPI: 'Qualified Pipeline & Blended ROAS',
    deliverables: [
      'Paid Search & Paid Social Management (Google, LinkedIn, Meta)',
      'Technical SEO & High-Intent B2B Content Strategy',
      'Landing Page Conversion Rate Optimization (CRO)',
      'CRM Funnel Integration & Monthly Attribution Reporting',
    ],
    roadmap: [
      {
        phase: 'Tracking & Funnel Audit',
        timeframe: 'Month 1 (Weeks 1–2)',
        focus: 'Analytics verification, CRM pipeline mapping, keyword research, and conversion gap audit.',
        outputs: ['Attribution & Tracking Architecture', 'Channel Spend Allocation Plan'],
      },
      {
        phase: 'Campaign & Landing Launch',
        timeframe: 'Month 1 (Weeks 3–4)',
        focus: 'Deployment of segmented search/ABM campaigns, creative variants, and dedicated landing pages.',
        outputs: ['Live Multi-Channel Ad Suites', 'High-Conversion Landing Pages'],
      },
      {
        phase: 'Weekly Testing & Scale',
        timeframe: 'Months 2+',
        focus: 'Creative A/B sprints, bid optimization, SEO authority building, and executive ROI reviews.',
        outputs: ['Live Executive BI Dashboard', 'Monthly Performance & Pipeline Review'],
      },
    ],
    relatedCaseId: 'verve-consumer',
  },
  {
    id: 'corporate-events',
    number: '03',
    tag: 'Experiential Practice',
    title: 'Corporate Events & Trade Show Management',
    subtitle: 'Executive Summits, Launches & Exhibition Production',
    summary:
      'Turnkey planning, spatial design, vendor coordination, and on-site management for corporate conferences, product unveils, executive roundtables, and national trade show pavilions.',
    overview:
      'In-person executive moments remain one of the highest-converting trust builders in B2B commerce. LootCrest handles every operational and creative layer of your live events—from venue sourcing, architectural booth design, and AV show-calling to pre-event attendee marketing and post-event CRM lead attribution.',
    whoItIsFor: [
      'Enterprises hosting annual user conferences, leadership summits, or partner forums',
      'B2B and industrial brands exhibiting at major national trade shows',
      'Organizations unveiling flagship products or hosting VIP client dinners',
    ],
    typicalTimeline: '8–16 Weeks per Production',
    primaryKPI: 'Attendee Satisfaction & Event-Sourced Pipeline',
    deliverables: [
      'Annual Corporate Conferences & Executive Summits',
      'Trade Show Booth Strategy, Design & On-Site Logistics',
      'Product Launch Events & VIP Client Hospitality',
      'Attendee Registration Campaigns & Sponsor Management',
    ],
    roadmap: [
      {
        phase: 'Concept, Venue & Budget',
        timeframe: 'Weeks 1–4',
        focus: 'Event narrative, venue/exhibition contracting, spatial floorplan, and vendor budget schedule.',
        outputs: ['Master Production Schedule', 'Spatial & Stage Design Concept'],
      },
      {
        phase: 'Registration & Buildout',
        timeframe: 'Weeks 5–11',
        focus: 'Attendee acquisition campaigns, speaker/sponsor coordination, booth fabrication, and AV specs.',
        outputs: ['Event Microsite & Registration Flow', 'Complete Run-of-Show Playbook'],
      },
      {
        phase: 'On-Site Execution & Follow-Up',
        timeframe: 'Weeks 12–16',
        focus: 'On-site show direction, live lead capture, media coverage, and post-event pipeline reporting.',
        outputs: ['Turnkey Live Production', 'Post-Event ROI & Pipeline Debrief'],
      },
    ],
    relatedCaseId: 'meridian-summit',
  },
  {
    id: 'brand-communications',
    number: '04',
    tag: 'Brand Practice',
    title: 'Brand Strategy & Corporate Communications',
    subtitle: 'Visual Identity, Web Flagships & Public Relations',
    summary:
      'Cohesive brand architecture, high-trust corporate websites, executive sales collateral, and earned media communications that strengthen institutional credibility.',
    overview:
      'Decision-makers evaluate your credibility within seconds of encountering your website, pitch deck, or press coverage. Our Brand Strategy & Corporate Communications practice crafts authoritative visual identities, editorial B2B websites, sales enablement libraries, and earned industry PR programs that elevate enterprise trust.',
    whoItIsFor: [
      'Growing companies outgrowing an early-stage logo or fragmented website',
      'Organizations preparing for enterprise sales expansion, M&A, or major launches',
      'Executive teams seeking consistent sales collateral and credible trade press visibility',
    ],
    typicalTimeline: '6–10 Weeks / Project-Based',
    primaryKPI: 'Brand Authority & Conversion Lift',
    deliverables: [
      'Corporate Visual Identity Systems & Brand Guidelines',
      'B2B Website UX Architecture & Executive Copywriting',
      'Sales Enablement Decks, Whitepapers & Case Books',
      'Press Releases, Media Relations & Thought Leadership PR',
    ],
    roadmap: [
      {
        phase: 'Brand Audit & Narrative',
        timeframe: 'Weeks 1–2',
        focus: 'Visual and verbal audit, brand architecture definition, and executive voice guidelines.',
        outputs: ['Brand Strategy Brief', 'Corporate Narrative & Tone Guide'],
      },
      {
        phase: 'Identity & Digital System',
        timeframe: 'Weeks 3–6',
        focus: 'Logo & typography system, design tokens, B2B website UX/UI, and core collateral templates.',
        outputs: ['Comprehensive Brand Book', 'High-Conversion Web Design System'],
      },
      {
        phase: 'Rollout & Media Launch',
        timeframe: 'Weeks 7–10',
        focus: 'Web engineering launch, sales deck enablement, press kit distribution, and trade outreach.',
        outputs: ['Live Corporate Website', 'Press Kit & Executive Launch Comms'],
      },
    ],
    relatedCaseId: 'apex-industrial',
  },
];

export interface IndustryItem {
  id: string;
  name: string;
  detail: string;
  typicalChallenges: string[];
  recommendedPractices: string[];
  representativeResult: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'b2b-saas',
    name: 'B2B SaaS & Enterprise Software',
    detail: 'Go-to-market launches, LinkedIn ABM demand generation, and annual user conferences.',
    typicalChallenges: [
      'Long enterprise sales cycles with multiple technical and executive buyers',
      'High cost-per-demo on generic paid search campaigns',
    ],
    recommendedPractices: ['Business & Go-To-Market Consulting', 'Digital Marketing & Lead Generation'],
    representativeResult: '3.4× qualified enterprise pipeline growth within two quarters',
  },
  {
    id: 'professional-services',
    name: 'Professional & Advisory Services',
    detail: 'Brand repositioning, thought leadership PR, and executive roundtable programs.',
    typicalChallenges: [
      'Differentiating firm expertise in crowded regional or national markets',
      'Converting partner expertise into repeatable inbound corporate inquiries',
    ],
    recommendedPractices: ['Brand Strategy & Corporate Communications', 'Corporate Events & Trade Show Management'],
    representativeResult: '40%+ increase in qualified C-suite inbound consultation requests',
  },
  {
    id: 'consumer-retail',
    name: 'Consumer Goods & Modern Retail',
    detail: 'Omnichannel performance marketing, retail launch events, and brand refreshes.',
    typicalChallenges: [
      'Rising digital acquisition costs across paid social channels',
      'Aligning direct-to-consumer digital storefronts with wholesale retail expansion',
    ],
    recommendedPractices: ['Digital Marketing & Lead Generation', 'Brand Strategy & Corporate Communications'],
    representativeResult: '+184% YoY revenue growth with 4.2× blended ROAS',
  },
  {
    id: 'industrial-logistics',
    name: 'Industrial, Logistics & Manufacturing',
    detail: 'National trade show pavilions, B2B digital modernization, and lead capture systems.',
    typicalChallenges: [
      'Outdated digital presence failing to reflect real-world operational scale',
      'Unmeasured trade show budgets with slow post-expo sales follow-up',
    ],
    recommendedPractices: ['Corporate Events & Trade Show Management', 'Business & Go-To-Market Consulting'],
    representativeResult: '$18.5M attributed pipeline across three national industry expos',
  },
  {
    id: 'healthcare-life-sciences',
    name: 'Healthcare & Life Sciences',
    detail: 'Compliant corporate communications, symposium management, and stakeholder outreach.',
    typicalChallenges: [
      'Communicating complex clinical or operational value clearly to hospital and enterprise buyers',
      'Executing high-precision medical conferences and advisory boards',
    ],
    recommendedPractices: ['Corporate Events & Trade Show Management', 'Brand Strategy & Corporate Communications'],
    representativeResult: '96% delegate satisfaction across flagship executive symposiums',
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
    title: 'Milestone Project Agreement',
    billingType: 'Fixed Fee · Milestone Invoicing',
    idealFor: 'GTM consulting studies, brand refreshes, or website builds',
    description:
      'Clearly defined Statement of Work (SOW) with fixed deliverables, scheduled executive checkpoints, and transparent milestone billing.',
    features: [
      'Dedicated Engagement Director & Senior Specialists',
      'Comprehensive Discovery & Stakeholder Audit',
      'Defined 6–12 Week Delivery Schedule',
      'Full Deliverable & IP Ownership Upon Completion',
    ],
  },
  {
    id: 'monthly-retainer',
    badge: 'Most Popular',
    title: 'Monthly Growth Retainer',
    billingType: 'Monthly Corporate Retainer',
    idealFor: 'Organizations scaling ongoing digital acquisition & advisory',
    description:
      'An embedded senior consulting and marketing team managing paid media, SEO, CRO, and executive strategy with transparent monthly KPI reporting.',
    features: [
      'Cross-Functional Advisory + Performance Marketing Team',
      'Always-On Paid Search, LinkedIn ABM & SEO Execution',
      'Live Executive Attribution & Pipeline Dashboard',
      'Bi-Weekly Sprint Reviews & Quarterly Planning',
    ],
    highlighted: true,
  },
  {
    id: 'event-production',
    badge: 'Turnkey Production',
    title: 'Corporate Event & Trade Show Program',
    billingType: 'Management Fee + Transparent Vendor Schedule',
    idealFor: 'Executive summits, product launches & national exhibitions',
    description:
      'Complete end-to-end event management from venue sourcing and booth design to attendee marketing, AV show-calling, and post-event pipeline tracking.',
    features: [
      'Venue Sourcing, Spatial & Exhibition Booth Design',
      'Attendee Registration & Pre-Event Demand Campaigns',
      'On-Site Production, AV Staging & Vendor Coordination',
      'Post-Event Lead Attribution & Executive Debrief',
    ],
  },
];

export interface CaseStudy {
  id: string;
  clientType: string;
  practiceTag: string;
  practiceId: string;
  title: string;
  metric: string;
  metricLabel: string;
  timeline: string;
  servicesUsed: string[];
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'northstar-cloud',
    clientType: 'Series B Enterprise Software Company',
    practiceTag: 'Consulting + Digital Marketing',
    practiceId: 'business-consulting',
    title: 'Enterprise Go-To-Market Repositioning & Demand Generation',
    metric: '3.4×',
    metricLabel: 'Qualified Enterprise Pipeline',
    timeline: '6-Month Integrated Engagement',
    servicesUsed: ['GTM Consulting', 'LinkedIn & Search ABM', 'CRM Attribution'],
    summary:
      'Restructured commercial positioning, enterprise ABM campaigns, and CRM attribution across North America.',
    challenge:
      'After strong mid-market adoption, the company faced stalled enterprise win rates due to inconsistent messaging and unattributed marketing spend.',
    solution:
      'LootCrest interviewed 28 enterprise buyers, delivered a refreshed positioning playbook, launched segmented LinkedIn and search campaigns, and unified HubSpot pipeline reporting.',
    outcomes: [
      '3.4× increase in sales-qualified enterprise opportunities in two quarters',
      '38% reduction in blended Customer Acquisition Cost (CAC)',
      '100% marketing-to-revenue attribution across paid and organic channels',
    ],
  },
  {
    id: 'meridian-summit',
    clientType: 'National Commerce & FinTech Association',
    practiceTag: 'Corporate Events + Brand Comms',
    practiceId: 'corporate-events',
    title: 'Turnkey Production for a 1,200-Delegate Executive Leadership Summit',
    metric: '96%',
    metricLabel: 'Attendee Satisfaction Score',
    timeline: '14-Week Turnkey Production',
    servicesUsed: ['Event Management', 'Brand Identity', 'Media Relations'],
    summary:
      'Delivered complete brand identity, keynote staging, sponsor pavilions, and delegate acquisition for an annual flagship conference.',
    challenge:
      'The association needed to scale a regional gathering into a premier national executive conference within a 14-week production timeline.',
    solution:
      'We oversaw venue logistics, architectural stage design, omnichannel delegate registration, sponsor fulfillment, and trade press coordination.',
    outcomes: [
      'Sold-out attendance of 1,240 C-suite and VP-level executives',
      '42% year-over-year expansion in corporate sponsorship revenue',
      '18 earned trade media placements and 2.1M post-event impressions',
    ],
  },
  {
    id: 'verve-consumer',
    clientType: 'Direct-to-Consumer Health & Retail Brand',
    practiceTag: 'Digital Marketing + Brand Strategy',
    practiceId: 'digital-marketing',
    title: 'Brand Modernization & National Retail Launch Campaign',
    metric: '+184%',
    metricLabel: 'Year-over-Year Revenue Growth',
    timeline: '12-Month Growth Retainer',
    servicesUsed: ['Brand Strategy', 'Paid Media & CRO', 'PR Announcements'],
    summary:
      'Modernized brand guidelines, rebuilt the digital storefront UX, and scaled paid acquisition ahead of nationwide retail expansion.',
    challenge:
      'Rising media costs and an outdated web experience were constraining repeat customer orders and wholesale buyer conversion.',
    solution:
      'LootCrest created a clean editorial identity system, redesigned product landing flows, implemented disciplined weekly creative testing, and coordinated trade press announcements.',
    outcomes: [
      '+184% YoY revenue growth at 4.2× blended return on ad spend',
      '+47% lift in 90-day customer repeat purchase rate',
      'Expanded distribution into 140+ specialty retail locations',
    ],
  },
  {
    id: 'apex-industrial',
    clientType: 'North American Manufacturing Group',
    practiceTag: 'Trade Show Management + Consulting',
    practiceId: 'brand-communications',
    title: 'National Exhibition Pavilion & Digital Lead Capture Program',
    metric: '$18.5M',
    metricLabel: 'Attributed Trade Show Pipeline',
    timeline: 'Multi-Expo Annual Program',
    servicesUsed: ['Trade Show Production', 'GTM Advisory', 'Sales Collateral'],
    summary:
      'Redesigned modular exhibition booths paired with interactive ROI tools and automated post-show sales follow-up.',
    challenge:
      'Substantial annual exhibition budgets lacked structured pre-show outreach and reliable CRM follow-up after events closed.',
    solution:
      'We engineered a modular 40×40 trade show pavilion, built digital ROI calculators synced directly with Salesforce, and executed pre-show VIP meeting campaigns.',
    outcomes: [
      '$18.5M in qualified commercial pipeline across three major industry expos',
      'Under 2-hour average sales follow-up speed after booth check-in',
      'Adopted as the standardized exhibition playbook across four divisions',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Commercial Audit',
    duration: 'Weeks 1–2',
    description:
      'Structured review of market positioning, historical marketing performance, event calendars, and unit economics.',
  },
  {
    step: '02',
    title: 'Strategic Blueprint',
    duration: 'Weeks 3–4',
    description:
      'Formal delivery of your GTM strategy, channel budget allocation, brand direction, or event production schedule.',
  },
  {
    step: '03',
    title: 'Integrated Execution',
    duration: 'Active Sprints',
    description:
      'Dedicated consultants, performance marketers, designers, and event producers execute on schedule against clear milestones.',
  },
  {
    step: '04',
    title: 'Measurement & Scale',
    duration: 'Ongoing',
    description:
      'Monthly executive reporting ties every campaign and corporate event to pipeline contribution, ROI, and growth targets.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What exact services does LootCrest LLC provide?',
    answer:
      'LootCrest LLC is a B2B professional services firm operating across four integrated practices: Business & Go-To-Market Consulting, Digital Marketing & Lead Generation, Corporate Events & Trade Show Management, and Brand Strategy & Corporate Communications.',
  },
  {
    question: 'How are engagements contracted and invoiced?',
    answer:
      'All client work is governed by a formal Master Services Agreement (MSA) and Statement of Work (SOW). Clients are billed via standard corporate ACH or wire invoices on fixed milestone schedules, monthly retainers, or turnkey event production budgets.',
  },
  {
    question: 'Can we engage LootCrest LLC for a single practice area?',
    answer:
      'Yes. Clients frequently start with a focused engagement—such as a go-to-market consulting audit, a digital lead generation retainer, or an upcoming trade show—and expand into additional practices as needed.',
  },
  {
    question: 'Where is LootCrest LLC registered and operating?',
    answer:
      'LootCrest LLC is a Wyoming Limited Liability Company with its registered and operating address at 2240 E 12th Street, Suite 95, Casper, WY 82609, USA. We serve B2B clients across the United States and internationally.',
  },
];

export const MARQUEE_ITEMS = [
  'Business & Go-To-Market Consulting',
  'Digital Marketing & Lead Generation',
  'Corporate Events & Trade Shows',
  'Brand Strategy & Communications',
  'Executive Summits & Launches',
  'B2B Paid Search & LinkedIn ABM',
  'Market Research & Pricing Audits',
  'Corporate Identity & Web UX',
];
