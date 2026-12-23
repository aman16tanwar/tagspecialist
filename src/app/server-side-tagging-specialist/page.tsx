import type { Metadata } from 'next';
import SSTSpecialistLanding from '@/components/landing/SSTSpecialistLanding';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/site';
import { IMPLEMENTATION_COST, PLANS, usd } from '@/data/quoteRules';

export const metadata: Metadata = {
  // absolute: the full title is already at Google's display limit without the brand suffix.
  title: { absolute: 'Server-Side Tagging Specialist | GTM, Meta CAPI & Google Ads' },
  description: `Server-side tracking implementation by a senior specialist: server-side GTM, Meta CAPI and Google Ads Enhanced Conversions. Setup from ${usd(PLANS.starter.setupFrom)}, managed from ${usd(PLANS.starter.monthly)}/month.`,
  keywords: 'server-side tagging specialist, server-side tracking specialist, server-side tracking expert, server side tagging implementation, GTM server-side specialist, server-side tracking consultant, hire server-side tagging expert, managed server-side tracking, conversion API specialist, tagging specialist, server-side tagging agency',
  alternates: {
    canonical: '/server-side-tagging-specialist',
  },
  openGraph: {
    title: 'Server-Side Tagging Specialist | GTM, Meta CAPI & Google Ads',
    description: `Server-side tracking implementation by a senior specialist: server-side GTM, Meta CAPI and Google Ads Enhanced Conversions. Setup from ${usd(PLANS.starter.setupFrom)}, managed from ${usd(PLANS.starter.monthly)}/month.`,
    type: 'website',
    url: '/server-side-tagging-specialist',
  },
};

export default function SSTSpecialistPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        name: 'Server-Side Tagging Specialist Services',
        description: 'Expert server-side tagging implementation, Meta CAPI, Google Ads Enhanced Conversions, and managed tracking infrastructure by a certified specialist with 10 years of experience.',
        provider: {
          '@type': 'Organization',
          name: 'Tag Specialist',
          url: SITE_URL,
        },
        serviceType: 'Server-Side Tagging Implementation',
        areaServed: 'Worldwide',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Server-Side Tagging Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Server-Side GTM Setup',
                description: 'Full server-side Google Tag Manager deployment on Cloud Run with custom domain routing, first-party cookies, and ad blocker bypass.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Conversion API Integration',
                description: 'Meta Conversion API (CAPI), Google Ads Enhanced Conversions, TikTok Events API, and Pinterest Conversion API server-side setup.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Managed Server-Side Tracking',
                description: `Ongoing managed server-side tracking infrastructure with monitoring, maintenance, and optimization starting at ${usd(PLANS.starter.monthly)}/month.`,
              },
            },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What does a server-side tagging specialist do?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A server-side tagging specialist implements and manages server-side tracking infrastructure. This includes deploying GTM server containers on cloud platforms, setting up Conversion APIs for Meta, Google, and TikTok, configuring custom domains for first-party cookies, and recovering conversion data that client-side tracking misses.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is a server-side tracking specialist the same as a server-side tagging specialist?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. "Server-side tracking specialist" and "server-side tagging specialist" describe the same role. Both implement server-side GTM, conversion APIs (Meta CAPI, Google Ads Enhanced Conversions, TikTok Events API), first-party cookie configuration, and ad blocker bypass. Marketing teams typically say "tracking specialist" while engineering teams say "tagging specialist," but the deliverables are identical.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much does server-side tagging implementation cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: IMPLEMENTATION_COST,
            },
          },
          {
            '@type': 'Question',
            name: 'How much more conversion data does server-side tagging capture?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It depends on how much signal your current setup is losing. Google reports Enhanced Conversions recover 5-17% additional conversions, and a 2022 Meta study found 13% lower cost per result for advertisers running the Conversions API alongside the Pixel. First-party, server-side delivery reduces the data lost to browser restrictions and some ad blockers.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long does server-side tagging implementation take?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A typical server-side tagging implementation takes 2-4 weeks. This includes architecture design, server container deployment, conversion API setup, parallel testing alongside existing client-side tracking, and data validation before full cutover.',
            },
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Server-Side Tagging Specialist', item: `${SITE_URL}/server-side-tagging-specialist` },
        ],
      },
      {
        '@type': 'WebPage',
        name: 'Server-Side Tagging Specialist',
        url: `${SITE_URL}/server-side-tagging-specialist`,
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '[data-speakable]'],
        },
        description: `A server-side tagging specialist implements GTM server containers, conversion APIs (Meta CAPI, Google Ads Enhanced Conversions, TikTok Events API), and managed tracking infrastructure. First-party, server-side delivery reduces the data lost to browser restrictions and some ad blockers. Implementation typically takes 2-4 weeks. Setup starts at ${usd(PLANS.starter.setupFrom)} for a single site, with managed tracking from ${usd(PLANS.starter.monthly)}/month.`,
      },
    ],
  };

  return (
    <div className="pt-20">
      <JsonLd data={serviceSchema} />
      <SSTSpecialistLanding />
    </div>
  );
}
