import type { Metadata } from 'next';
import AgencyPartnerLanding from '@/components/landing/AgencyPartnerLanding';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/site';
import { PARTNER_DISCOUNT, partnerMargin } from '@/data/quoteRules';

export const metadata: Metadata = {
  title: 'Agency Partner Program',
  description: 'Add server-side tracking to your agency\'s services, white-label. I handle the setup, hosting and support, and you keep 15-35% of every monthly plan.',
  keywords: 'agency partner program, white label tracking, reseller program, server-side tracking partner, marketing agency partnership',
  alternates: {
    canonical: '/agency-partners',
  },
  openGraph: {
    title: 'Agency Partner Program | Tag Specialist',
    description: 'White-label server-side tracking for agencies. I handle the tech, you keep the margin.',
    type: 'website',
    url: '/agency-partners',
  },
};

export default function AgencyPartnersPage() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Tag Specialist',
        url: SITE_URL,
        description: 'Analytics and tracking specialists offering agency partnership programs.',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Partnership Inquiries',
          url: `${SITE_URL}/agency-partners`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How much can I earn as an agency partner?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Agency partners keep ${partnerMargin(PARTNER_DISCOUNT.affiliate, PARTNER_DISCOUNT.enterprise)} per client per month, depending on the client's plan and your tier. Affiliates (1-4 clients) get 15% off, Agencies (5-19 clients) get 25% off, and Enterprise (20+ clients) get 35% off.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Is the agency partner program white-label?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes — the work is fully white-label. Your clients see your brand, and never see me. I handle the technical implementation and support behind the scenes.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need technical expertise to join?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. I handle the technical work — server setup, tag implementation, monitoring, and troubleshooting. You just need to identify clients who need better tracking and make the introduction.',
            },
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Agency Partners', item: `${SITE_URL}/agency-partners` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <AgencyPartnerLanding />
    </>
  );
}
