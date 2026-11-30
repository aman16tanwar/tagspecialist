// Pricing rules for the server-side quote configurator.
//
// ⚠️ ALL NUMBERS ARE PLACEHOLDERS. Edit this file, not the component.
// Hours/cost logic stays internal: the UI only ever shows the final range,
// the recommended plan and the monthly fee, never per-item amounts.

export type PlanId = 'starter' | 'growth' | 'multi';

export interface Plan {
  id: PlanId;
  name: string;
  monthly: number; // USD
  monthlyPrefix?: string; // e.g. "from"
  blurb: string;
  includes: string[]; // what the monthly fee covers, shown on the quote result
}

export const PLANS: Record<PlanId, Plan> = {
  starter: {
    id: 'starter',
    name: 'Starter',
    monthly: 300,
    blurb: 'One site, GA4 plus Meta CAPI and Google Ads Enhanced Conversions.',
    includes: [
      'Server-side GTM hosting on your own first-party subdomain',
      'GA4, Meta CAPI and Google Ads Enhanced Conversions kept running',
      'Automated monitoring and alerts',
      'Fixes when ad platforms or browsers change',
      'Monthly health report',
      '1 hour/month of changes',
      'Email support, next-business-day response',
    ],
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    monthly: 550,
    blurb: 'Several ad platforms, Consent Mode and weekly monitoring.',
    includes: [
      'Server-side GTM hosting for up to 3 sites',
      'Meta CAPI, Google Ads and one more platform kept running',
      'Consent Mode v2 maintained',
      'Automated monitoring plus weekly tracking checks',
      'Fixes when ad platforms or browsers change',
      'Monthly health report',
      '2 hours/month of changes',
      'Email support, next-business-day response',
    ],
  },
  multi: {
    id: 'multi',
    name: 'Multi-property',
    monthly: 950,
    monthlyPrefix: 'from',
    blurb: 'Multiple sites, booking engines or Floodlight.',
    includes: [
      'Server-side GTM hosting for 4+ sites or booking engines',
      'Floodlight and any ad platform kept running',
      'Booking engine cross-domain tracking maintained',
      'Automated monitoring plus weekly tracking checks',
      'Fixes when ad platforms or browsers change',
      'Monthly review call',
      '4 hours/month of changes',
      'Email support, next-business-day response',
    ],
  },
};

/** What the BigQuery reporting add-on covers each month. */
export const BIGQUERY_INCLUDES = [
  'GA4 → BigQuery export health checks',
  'Cost limits so a runaway query can’t surprise you',
  'Clean reporting tables kept up to date',
  'Dashboard upkeep',
];

const PLAN_RANK: Record<PlanId, number> = { starter: 0, growth: 1, multi: 2 };
export const maxPlan = (a: PlanId, b: PlanId): PlanId => (PLAN_RANK[a] >= PLAN_RANK[b] ? a : b);

/** Base setup for every build: sGTM container, custom subdomain, GA4 server client, QA. */
export const BASE_SETUP = 750;

/**
 * The range shown is the expected total -10% / +20%. Expected costs are summed, not
 * worst cases: independent overruns rarely all happen at once. Skewed upward because
 * projects overrun more often than they underrun.
 */
export const RANGE_BAND = { below: 0.1, above: 0.2 };

export const SCOPING_FEE = 150;

/** Meta: advertisers using CAPI alongside the pixel see on average 13% lower cost per result. */
export const META_CAPI_CPR_REDUCTION = 0.13;

export interface Option {
  value: string;
  label: string;
  hint?: string;
  setup?: number; // expected setup cost (USD) this answer adds
  monthly?: number; // added to the monthly fee
  monthlyLabel?: string; // shown in the monthly breakdown
  plan?: PlanId; // minimum plan this answer requires
  needsScoping?: boolean; // can't be priced honestly up front
  custom?: string; // shown as "quoted at scoping" line item
  note?: string; // caveat shown on the result
  access?: string[]; // access-checklist item ids
  lowSpend?: boolean; // managed tracking probably isn't worth it at this spend
  spendFloor?: number; // conservative monthly ad spend, for the value line
}

export interface Question {
  id: string;
  section: 'setup' | 'platforms' | 'data';
  label: string;
  help?: string;
  multi?: boolean;
  optional?: boolean;
  showIf?: (a: Answers) => boolean;
  options: Option[];
}

export type Answers = Record<string, string | string[] | undefined>;

export const SECTIONS = [
  { id: 'setup', title: 'Your current setup' },
  { id: 'platforms', title: 'Platforms & server-side' },
  { id: 'data', title: 'Data & warehouse (optional)' },
] as const;

const has = (a: Answers, q: string, v: string) => {
  const x = a[q];
  return Array.isArray(x) ? x.includes(v) : x === v;
};

export const QUESTIONS: Question[] = [
  // ── Section 1: current setup ──────────────────────────────
  {
    id: 'adSpend',
    section: 'setup',
    label: 'Roughly how much do you spend on ads per month?',
    help: 'Across Meta, Google and any other platforms.',
    options: [
      { value: 'under5k', label: 'Under $5K', lowSpend: true },
      { value: '5-10k', label: '$5K–10K', spendFloor: 5000 },
      { value: '10-50k', label: '$10K–50K', spendFloor: 10000 },
      { value: '50k+', label: '$50K+', spendFloor: 50000 },
    ],
  },
  {
    id: 'sites',
    section: 'setup',
    label: 'How many websites or properties need tracking?',
    options: [
      { value: '1', label: '1 site' },
      { value: '2-3', label: '2–3 sites', setup: 550, plan: 'growth' },
      { value: '4+', label: '4 or more', plan: 'multi', needsScoping: true },
    ],
  },
  {
    id: 'siteType',
    section: 'setup',
    label: 'What kind of site is it?',
    options: [
      { value: 'shopify', label: 'Shopify', setup: 100 },
      { value: 'woo', label: 'WooCommerce', setup: 100 },
      { value: 'custom', label: 'Custom ecommerce', setup: 400 },
      { value: 'leadgen', label: 'Lead generation (forms)', setup: 100 },
      { value: 'hotel', label: 'Hotel with a booking engine', setup: 850, plan: 'growth', access: ['bookingEngine'] },
    ],
  },
  {
    id: 'engine',
    section: 'setup',
    label: 'Which booking engine?',
    showIf: (a) => a.siteType === 'hotel',
    options: [
      { value: 'synxis', label: 'SynXis' },
      { value: 'cloudbeds', label: 'Cloudbeds' },
      { value: 'mews', label: 'Mews' },
      { value: 'siteminder', label: 'SiteMinder' },
      { value: 'other', label: 'Other', needsScoping: true },
    ],
  },
  {
    id: 'gtm',
    section: 'setup',
    label: 'Do you have Google Tag Manager installed?',
    options: [
      { value: 'clean', label: 'Yes, and it’s organized', access: ['gtm'] },
      { value: 'messy', label: 'Yes, but it’s messy', setup: 350, access: ['gtm'] },
      { value: 'none', label: 'No', setup: 300 },
      { value: 'unsure', label: 'Not sure', setup: 200, access: ['gtm'] },
    ],
  },
  {
    id: 'ga4',
    section: 'setup',
    label: 'Is GA4 set up correctly?',
    help: 'Most sites we review have GA4 issues they don’t know about.',
    options: [
      { value: 'good', label: 'Yes, we trust the numbers', access: ['ga4'] },
      { value: 'off', label: 'Installed, but numbers look off', setup: 550, access: ['ga4'] },
      { value: 'none', label: 'Not installed', setup: 400 },
      { value: 'unsure', label: 'Not sure', setup: 600, needsScoping: true, access: ['ga4'] },
    ],
  },
  {
    id: 'dataLayer',
    section: 'setup',
    label: 'Does your site already send purchase/lead events to the dataLayer?',
    options: [
      { value: 'yes', label: 'Yes, with full details' },
      { value: 'partial', label: 'Partly', setup: 350 },
      { value: 'no', label: 'No', setup: 650, note: 'Your developer may need to add dataLayer code. We provide the spec.' },
      { value: 'unsure', label: 'Not sure', setup: 350 },
    ],
  },

  // ── Section 2: platforms & server-side ────────────────────
  {
    id: 'platforms',
    section: 'platforms',
    label: 'Which platforms should get server-side conversions?',
    help: 'Select all that apply.',
    multi: true,
    options: [
      { value: 'meta', label: 'Meta Conversions API', setup: 325, access: ['meta'] },
      { value: 'gads', label: 'Google Ads (Enhanced Conversions)', setup: 325, access: ['gads'] },
      { value: 'tiktok', label: 'TikTok Events API', setup: 300, access: ['tiktok'] },
      { value: 'msads', label: 'Microsoft Ads', setup: 300, access: ['msads'] },
      { value: 'linkedin', label: 'LinkedIn CAPI', setup: 300, access: ['linkedin'] },
      { value: 'pinterest', label: 'Pinterest API', setup: 300, access: ['pinterest'] },
      { value: 'floodlight', label: 'Floodlight (CM360)', setup: 600, plan: 'multi', access: ['floodlight'] },
    ],
  },
  {
    id: 'consent',
    section: 'platforms',
    label: 'Consent Mode v2 / cookie banner?',
    options: [
      { value: 'have', label: 'Already set up' },
      { value: 'need', label: 'Need it', setup: 400, plan: 'growth' },
      { value: 'unsure', label: 'Not sure', setup: 200 },
    ],
  },
  {
    id: 'dns',
    section: 'platforms',
    label: 'Can you add a DNS record for your domain?',
    help: 'Needed for a first-party tracking subdomain like sgtm.yoursite.com.',
    options: [
      { value: 'yes', label: 'Yes, I can', access: ['dns'] },
      { value: 'other', label: 'Someone else manages it', setup: 75, access: ['dnsContact'] },
      { value: 'unsure', label: 'Don’t know', setup: 150, access: ['dnsContact'] },
    ],
  },

  // ── Section 3: data & warehouse (optional) ────────────────
  {
    id: 'bigquery',
    section: 'data',
    optional: true,
    label: 'Send your GA4 data to BigQuery?',
    options: [
      { value: 'no', label: 'No thanks' },
      {
        value: 'yes',
        label: 'Yes, set it up',
        setup: 325,
        // $200 so Starter + BigQuery = $500. Covers export health checks, cost limits,
        // clean reporting tables and dashboard upkeep. Prices must only go up as
        // services are added, so this stays an add-on rather than a flat bundle.
        monthly: 200,
        monthlyLabel: 'BigQuery reporting',
        note: 'BigQuery usage is billed to your own Google Cloud account (usually a few dollars a month).',
        access: ['gcp'],
      },
      { value: 'have', label: 'Already connected', access: ['gcp'] },
    ],
  },
  {
    id: 'gcpAccount',
    section: 'data',
    optional: true,
    label: 'Do you have a Google Cloud account?',
    showIf: (a) => a.bigquery === 'yes' || a.bigquery === 'have' || (!!a.crm && a.crm !== 'none'),
    options: [
      { value: 'yes', label: 'Yes, use ours' },
      {
        value: 'no',
        label: 'No, set one up for us',
        setup: 125,
        note: 'We create and manage the project for you. The data is yours, and ownership transfers to your Google account whenever you ask.',
      },
    ],
  },
  {
    id: 'crm',
    section: 'data',
    optional: true,
    label: 'Connect your CRM data with GA4?',
    options: [
      { value: 'none', label: 'No' },
      { value: 'hubspot', label: 'HubSpot', custom: 'CRM + GA4 join (HubSpot)', access: ['crm'] },
      { value: 'salesforce', label: 'Salesforce', custom: 'CRM + GA4 join (Salesforce)', access: ['crm'] },
      { value: 'zoho', label: 'Zoho', custom: 'CRM + GA4 join (Zoho)', access: ['crm'] },
      { value: 'pms', label: 'Booking engine / PMS', custom: 'Booking/PMS + GA4 join', access: ['crm'] },
      { value: 'sheet', label: 'Spreadsheet', custom: 'Spreadsheet + GA4 join', access: ['crm'] },
      { value: 'other', label: 'Other', custom: 'CRM + GA4 join', access: ['crm'] },
    ],
  },
  {
    id: 'joinKey',
    section: 'data',
    optional: true,
    label: 'Do your CRM records store a GA4 client ID, gclid, or order/booking ID?',
    help: 'This shared ID is what lets us match CRM records to website visits.',
    showIf: (a) => !!a.crm && a.crm !== 'none',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No', note: 'The CRM join starts from go-live. Past records can’t be matched without a shared ID.' },
      { value: 'unsure', label: 'Not sure' },
    ],
  },
  {
    id: 'crmOutput',
    section: 'data',
    optional: true,
    multi: true,
    label: 'What do you want from the combined data?',
    showIf: (a) => !!a.crm && a.crm !== 'none',
    options: [
      { value: 'dashboard', label: 'A Looker Studio dashboard' },
      { value: 'offline', label: 'Send closed deals back to Google Ads / Meta' },
      { value: 'raw', label: 'Raw tables for our analyst' },
    ],
  },
];

// ── Access checklist (what the client grants after accepting) ──
export const ACCESS_ITEMS: Record<string, { label: string; how: string }> = {
  gtm: { label: 'Google Tag Manager: Publish permission on the web container', how: 'GTM → Admin → User Management → add user' },
  ga4: { label: 'GA4: Editor role on the property', how: 'GA4 → Admin → Property access management' },
  meta: { label: 'Meta: partner access to your dataset (pixel)', how: 'Business Settings → Partners → share the dataset' },
  gads: { label: 'Google Ads: Standard access', how: 'Google Ads → Admin → Access and security' },
  tiktok: { label: 'TikTok: access to your pixel in Events Manager', how: 'TikTok Business Center → Members' },
  msads: { label: 'Microsoft Ads: Standard user', how: 'Microsoft Ads → Accounts & billing → Users' },
  linkedin: { label: 'LinkedIn: Campaign Manager access', how: 'Campaign Manager → Account → Manage access' },
  pinterest: { label: 'Pinterest: Ads account access', how: 'Business Manager → Partners' },
  floodlight: { label: 'Campaign Manager 360: Floodlight configuration access', how: 'CM360 → User profiles' },
  dns: { label: 'DNS: add one CNAME or A record', how: 'We send the exact record to add' },
  dnsContact: { label: 'DNS: contact details for whoever manages your domain', how: 'Your IT person, web host or agency' },
  bookingEngine: { label: 'Booking engine: admin access or a support contact', how: 'Needed for cross-domain tracking' },
  gcp: { label: 'Google Cloud: BigQuery access for our service account', how: 'IAM → grant access (we send the exact roles)' },
  crm: { label: 'CRM: API access or an export user', how: 'Read-only where possible' },
};

// ── Quote calculation ──────────────────────────────────────
export interface Quote {
  plan: Plan;
  setupMin: number;
  setupMax: number;
  monthly: number;
  monthlyItems: { label: string; amount: number }[];
  needsScoping: boolean;
  lowSpend: boolean;
  spendFloor: number;
  customItems: string[];
  notes: string[];
  access: string[];
}

export const visibleQuestions = (a: Answers) => QUESTIONS.filter((q) => !q.showIf || q.showIf(a));

export function computeQuote(a: Answers): Quote {
  let total = BASE_SETUP;
  let monthlyAddOns = 0;
  const monthlyItems: { label: string; amount: number }[] = [];
  let plan: PlanId = 'starter';
  let needsScoping = false;
  let lowSpend = false;
  let spendFloor = 0;
  const customItems: string[] = [];
  const notes: string[] = [];
  const access = new Set<string>();

  for (const q of visibleQuestions(a)) {
    const raw = a[q.id];
    const picked = Array.isArray(raw) ? raw : raw ? [raw] : [];
    for (const v of picked) {
      const o = q.options.find((x) => x.value === v);
      if (!o) continue;
      if (o.setup) total += o.setup;
      if (o.monthly) {
        monthlyAddOns += o.monthly;
        monthlyItems.push({ label: o.monthlyLabel ?? o.label, amount: o.monthly });
      }
      if (o.plan) plan = maxPlan(plan, o.plan);
      if (o.needsScoping) needsScoping = true;
      if (o.lowSpend) lowSpend = true;
      if (o.spendFloor) spendFloor = o.spendFloor;
      if (o.custom) customItems.push(o.custom);
      if (o.note) notes.push(o.note);
      o.access?.forEach((x) => access.add(x));
    }
  }

  // Plan by number of server-side ad platforms (Floodlight handled by its own rule).
  // Starter covers up to 2 (the usual Meta + Google Ads pair); 3 → Growth; 4+ → Multi.
  const platforms = (a.platforms as string[] | undefined)?.filter((p) => p !== 'floodlight') ?? [];
  if (platforms.length >= 4) plan = maxPlan(plan, 'multi');
  else if (platforms.length >= 3) plan = maxPlan(plan, 'growth');

  if (has(a, 'crmOutput', 'offline')) customItems.push('Closed deals sent back to the ad platforms');

  // Round to clean numbers: ranges should look considered, not computed.
  const round = (n: number) => Math.round(n / 50) * 50;

  return {
    plan: PLANS[plan],
    setupMin: round(total * (1 - RANGE_BAND.below)),
    setupMax: round(total * (1 + RANGE_BAND.above)),
    monthly: PLANS[plan].monthly + monthlyAddOns,
    monthlyItems: monthlyItems.length
      ? [{ label: `${PLANS[plan].name} plan`, amount: PLANS[plan].monthly }, ...monthlyItems]
      : [],
    needsScoping,
    lowSpend,
    spendFloor,
    customItems,
    notes,
    access: Array.from(access),
  };
}
