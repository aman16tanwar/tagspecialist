import type { Metadata } from 'next';
import ManagedTrackingLanding from '@/components/landing/ManagedTrackingLanding';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Managed Server-Side Tracking | Tag Specialist',
  description: 'Stop losing 40-70% of your conversion data. Fully managed server-side tracking for Google Ads, Meta CAPI, and more. From $300/month.',
  keywords: 'server-side tracking, Google Tag Manager server, Meta CAPI, conversion API, ad blocker bypass, managed tracking',
  alternates: {
    canonical: '/managed-tracking',
  },
  openGraph: {
    title: 'Managed Server-Side Tracking | Tag Specialist',
    description: 'Stop losing 40-70% of your conversion data. Fully managed server-side tracking from $300/month.',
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
            price: '300',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '300',
              priceCurrency: 'USD',
              billingDuration: 'P1M',
            },
          },
          {
            '@type': 'Offer',
            name: 'Growth',
            price: '550',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '550',
              priceCurrency: 'USD',
              billingDuration: 'P1M',
            },
          },
          {
            '@type': 'Offer',
            name: 'Multi-property',
            price: '950',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '950',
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
              text: 'Managed server-side tracking starts at $300/month (Starter: 1 site, GA4 plus Meta CAPI and Google Ads Enhanced Conversions). Growth is $550/month (up to 3 sites, three ad platforms, Consent Mode v2) and Multi-property starts at $950/month (4+ sites, booking engines, Floodlight). BigQuery reporting adds $200/month to any plan. One-time setup starts at $1,000, $1,500 and $2,500. All plans are billed monthly in advance with a 3-month minimum.',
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
              text: 'Recovery depends on how much signal the current setup is losing. Google case studies report +46% increase in Google Ads conversions and Meta studies show +90% increase in reported conversions, with 13% lower cost per result.',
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
