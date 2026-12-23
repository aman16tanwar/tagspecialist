// Single source of truth for pricing. Every page, FAQ, schema block and the quote tool
// reads plan prices from here. Change a price here, never in a component.
//
// Per-answer setup costs stay internal: the UI only ever shows the final range,
// the recommended plan and the monthly fee, never per-item amounts.

export type PlanId = 'starter' | 'growth' | 'multi';

export interface Plan {
  id: PlanId;
  name: string;
  monthly: number; // USD
  monthlyPrefix?: string; // e.g. "from"
  setupFrom: number; // USD, one-time. Also the lowest setup price a quote can show.
  blurb: string;
  includes: string[]; // what the monthly fee covers, shown on the quote result
}

export const PLANS: Record<PlanId, Plan> = {
  starter: {
    id: 'starter',
    name: 'Starter',
    monthly: 300,
    setupFrom: 1000,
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
    setupFrom: 1500,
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
    setupFrom: 2500,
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

export const usd = (n: number) =>
  `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;

/** "$300" or "from $950". */
export const monthlyPrice = (p: Plan) => `${p.monthlyPrefix ? `${p.monthlyPrefix} ` : ''}${usd(p.monthly)}`;

/** BigQuery reporting add-on, per month, on any plan. */
export const BIGQUERY_MONTHLY = 200;

export const BILLING_TERMS = 'USD, billed monthly in advance. 3-month minimum.';

/** Builds in the client's own Google Cloud account. Not a managed plan. */
export const OWN_CLOUD_BUILD = '$4,000–$15,000';

/** The approved answer to "what does implementation cost?", used in copy, FAQs and schema. */
export const IMPLEMENTATION_COST = `One-time setup starts at ${usd(PLANS.starter.setupFrom)} for a single site. Larger or custom builds are quoted at a fixed price after scoping. Ongoing managed tracking starts at ${usd(PLANS.starter.monthly)}/month.`;

/** Partner discounts off the monthly fee. */
export const PARTNER_DISCOUNT = { affiliate: 0.15, agency: 0.25, enterprise: 0.35 } as const;

/** What a partner keeps per client per month, lowest plan to highest: "$45–142.50". */
export const partnerMargin = (low: number, high: number = low) =>
  `${usd(PLANS.starter.monthly * low)}–${usd(PLANS.multi.monthly * high).slice(1)}`;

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
  showIf?: (a: Answers) => boolean;
  options: Option[];
}

export type Answers = Record<string, string | string[] | undefined>;

export const SECTIONS = [
  { id: 'setup', title: 'Your setup' },
  { id: 'platforms', title: 'Ad platforms' },
  { id: 'data', title: 'Data' },
] as const;

// Five questions at most. GTM, GA4, dataLayer, consent and DNS are checked in scoping
// instead, so the range states what it assumes (QUOTE_ASSUMPTIONS).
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
      { value: 'hotel', label: 'Hotel with a booking engine', setup: 850, plan: 'growth', needsScoping: true, access: ['bookingEngine'] },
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

  // ── Section 3: data ───────────────────────────────────────
  {
    id: 'bigquery',
    section: 'data',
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
        monthly: BIGQUERY_MONTHLY,
        monthlyLabel: 'BigQuery reporting',
        note: 'BigQuery usage is billed to your own Google Cloud account (usually a few dollars a month).',
        access: ['gcp'],
      },
    ],
  },
];

/** Shown next to every price range: what the number does and does not cover. */
export const QUOTE_ASSUMPTIONS =
  'Assumes GA4, Google Tag Manager and your site’s purchase or lead events already work. If they need fixing, or you need Consent Mode v2 on Starter, I quote that separately before any work starts.';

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
  bookingEngine: { label: 'Booking engine: admin access or a support contact', how: 'Needed for cross-domain tracking' },
  gcp: { label: 'Google Cloud: BigQuery access for our service account', how: 'IAM → grant access (we send the exact roles)' },
};

/** Needed for every build, whatever the answers. */
const BASE_ACCESS = ['gtm', 'ga4', 'dns'];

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
  const notes: string[] = [];
  const access = new Set<string>(BASE_ACCESS);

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
      if (o.note) notes.push(o.note);
      o.access?.forEach((x) => access.add(x));
    }
  }

  // Plan by number of server-side ad platforms (Floodlight handled by its own rule).
  // Starter covers up to 2 (the usual Meta + Google Ads pair); 3 → Growth; 4+ → Multi.
  const platforms = (a.platforms as string[] | undefined)?.filter((p) => p !== 'floodlight') ?? [];
  if (platforms.length >= 4) plan = maxPlan(plan, 'multi');
  else if (platforms.length >= 3) plan = maxPlan(plan, 'growth');

  // Round to clean numbers: ranges should look considered, not computed.
  const round = (n: number) => Math.round(n / 50) * 50;

  // Never quote below the plan's published setup price, and keep the range's width when it is.
  const setupMin = Math.max(PLANS[plan].setupFrom, round(total * (1 - RANGE_BAND.below)));
  const width = (1 + RANGE_BAND.above) / (1 - RANGE_BAND.below);

  return {
    plan: PLANS[plan],
    setupMin,
    setupMax: Math.max(round(setupMin * width), round(total * (1 + RANGE_BAND.above))),
    monthly: PLANS[plan].monthly + monthlyAddOns,
    monthlyItems: monthlyItems.length
      ? [{ label: `${PLANS[plan].name} plan`, amount: PLANS[plan].monthly }, ...monthlyItems]
      : [],
    needsScoping,
    lowSpend,
    spendFloor,
    notes,
    access: Array.from(access),
  };
}
