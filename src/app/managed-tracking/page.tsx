import type { Metadata } from 'next';
import ManagedTrackingLanding from '@/components/landing/ManagedTrackingLanding';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/site';
import { BIGQUERY_MONTHLY, PLANS, usd } from '@/data/quoteRules';

export const metadata: Metadata = {
  title: 'Managed Server-Side Tracking',
  description: `Managed server-side tracking for Google Ads, Meta and GA4. I set it up, host it and monitor it on your own subdomain. From ${usd(PLANS.starter.monthly)}/month, setup from ${usd(PLANS.starter.setupFrom)}.`,
  keywords: 'server-side tracking, Google Tag Manager server, Meta CAPI, conversion API, ad blocker bypass, managed tracking',
  alternates: {
    canonical: '/managed-tracking',
  },
  openGraph: {
    title: 'Managed Server-Side Tracking | Tag Specialist',
    description: `Server-side tracking set up, hosted and monitored for you. From ${usd(PLANS.starter.monthly)}/month.`,
    type: 'website',
    url: '/managed-tracking',
  },
};

export default function ManagedTrackingPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Managed Server-Side Tracking',
        description: 'Fully managed server-side tracking infrastructure for Google Ads Enhanced Conversions and Meta Conversion API.',
        provider: {
          '@type': 'Organization',
          name: 'Tag Specialist',
          url: SITE_URL,
        },
        serviceType: 'Marketing Analytics',
        offers: [
          {
            '@type': 'Offer',
            name: 'Starter',
            price: String(PLANS.starter.monthly),
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: String(PLANS.starter.monthly),
              priceCurrency: 'USD',
              billingDuration: 'P1M',
            },
          },
          {
            '@type': 'Offer',
            name: 'Growth',
            price: String(PLANS.growth.monthly),
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: String(PLANS.growth.monthly),
              priceCurrency: 'USD',
              billingDuration: 'P1M',
            },
          },
          {
            '@type': 'Offer',
            name: 'Multi-property',
            price: String(PLANS.multi.monthly),
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: String(PLANS.multi.monthly),
              priceCurrency: 'USD',
              billingDuration: 'P1M',
            },
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How much does managed server-side tracking cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Managed server-side tracking starts at ${usd(PLANS.starter.monthly)}/month (Starter: 1 site, GA4 plus Meta CAPI and Google Ads Enhanced Conversions). Growth is ${usd(PLANS.growth.monthly)}/month (up to 3 sites, three ad platforms, Consent Mode v2) and Multi-property starts at ${usd(PLANS.multi.monthly)}/month (4+ sites, booking engines, Floodlight). BigQuery reporting adds ${usd(BIGQUERY_MONTHLY)}/month to any plan. One-time setup starts at ${usd(PLANS.starter.setupFrom)}, ${usd(PLANS.growth.setupFrom)} and ${usd(PLANS.multi.setupFrom)}. All plans are billed monthly in advance with a 3-month minimum.`,
            },
          },
          {
            '@type': 'Question',
            name: 'What is included in managed server-side tracking?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'All plans include a server-side GTM container on a first-party subdomain, GA4, Meta CAPI and Google Ads Enhanced Conversions, automated monitoring and support. Higher tiers add more ad platforms, Consent Mode v2, cross-domain and booking-engine tracking, Floodlight, and more included hours.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much more conversion data will I capture?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Recovery depends on how much signal the current setup is losing. Google reports Enhanced Conversions recover 5-17% additional conversions, and a 2022 Meta study found 13% lower cost per result for advertisers running the Conversions API alongside the Pixel.',
            },
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Managed Tracking', item: `${SITE_URL}/managed-tracking` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <ManagedTrackingLanding />
    </>
  );
}
