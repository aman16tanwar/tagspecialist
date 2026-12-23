import type { Metadata } from 'next';
import ServicesSection from '@/components/services/ServicesSection';
import TrustedBy from '@/components/home/TrustedBy';
import PricingSection from '@/components/pricing/PricingSection';
import TestimonialsSection from '@/components/testimonials/TestimonialsSection';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/site';
import { BIGQUERY_MONTHLY, OWN_CLOUD_BUILD, PLANS, usd } from '@/data/quoteRules';

export const metadata: Metadata = {
  title: 'Server-Side Tracking & BigQuery Marketing Data Services',
  description: `Two services: server-side tracking (Meta CAPI, Google Ads Enhanced Conversions, GA4) managed from ${usd(PLANS.starter.monthly)}/month, and BigQuery marketing data that joins GA4 with your CRM.`,
  keywords: 'server-side tracking services, GA4 implementation, BigQuery data warehouse, GTM specialist services, conversion tracking, Meta CAPI, data engineering services',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Server-Side Tracking & BigQuery Marketing Data | Tag Specialist',
    description: `Server-side tracking managed from ${usd(PLANS.starter.monthly)}/month, plus BigQuery marketing data that joins GA4 with your CRM.`,
    type: 'website',
    url: '/services',
  },
};

export default function ServicesPage() {
  const servicesSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Server-Side Tracking & BigQuery Marketing Data',
        description: 'Server-side tracking for Meta, Google Ads and GA4, and BigQuery marketing data pipelines.',
        provider: {
          '@type': 'Organization',
          name: 'Tag Specialist',
          url: SITE_URL,
        },
        serviceType: 'Server-Side Tracking',
        offers: [
          {
            '@type': 'Offer',
            name: 'Server-Side Tracking',
            description: `Server-side GTM on your own subdomain with Meta CAPI, Google Ads Enhanced Conversions, GA4 and Consent Mode v2. Managed plans from ${usd(PLANS.starter.monthly)}/month, or built in your own Google Cloud.`,
          },
          {
            '@type': 'Offer',
            name: 'BigQuery Marketing Data',
            description: 'GA4 to BigQuery export, CRM and GA4 joined in BigQuery, closed deals sent back to Google Ads and Meta, and Looker Studio reporting.',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What server-side tracking services do you offer?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Full server-side GTM implementation including Google Ads Enhanced Conversions, Meta Conversion API (CAPI), ad blocker bypass, first-party identity stitching, cross-channel attribution, and Consent Mode v2. Managed plans start at ${usd(PLANS.starter.monthly)}/month plus a one-time setup from ${usd(PLANS.starter.setupFrom)}. Projects built in your own Google Cloud typically run ${OWN_CLOUD_BUILD} and are fixed-quoted after a $150 paid session.`,
            },
          },
          {
            '@type': 'Question',
            name: 'How much does BigQuery marketing data cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `BigQuery reporting can be added to any managed tracking plan for ${usd(BIGQUERY_MONTHLY)}/month. Larger work, such as joining CRM data with GA4 or sending closed deals back to the ad platforms, is fixed-quoted after a $150 paid session. BigQuery runs in your own Google Cloud account, so the data stays yours.`,
            },
          },
          {
            '@type': 'Question',
            name: 'What results can I expect from server-side tracking?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Results depend on how much signal your current setup is losing today. Published platform benchmarks give a realistic range: Meta reports advertisers running the Conversions API alongside the Pixel see around 13% lower cost per action and 8% more attributed conversions, and Google reports Enhanced Conversions recover 5-17% additional conversions. A 1-hour paid debug session shows which of these apply to your account.',
            },
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
        ],
      },
    ],
  };

  return (
    <div className="pt-20">
      <JsonLd data={servicesSchema} />
      <ServicesSection />
      <TrustedBy />
      <PricingSection />
      <TestimonialsSection />
    </div>
  );
}
