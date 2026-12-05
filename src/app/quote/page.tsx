import type { Metadata } from 'next';
import QuoteConfigurator from '@/components/quote/QuoteConfigurator';

export const metadata: Metadata = {
  title: 'Server-Side Tracking Quote | Tag Specialist',
  description: 'Answer a few questions about your setup and get a price range for server-side tracking.',
  alternates: { canonical: '/quote' },
  openGraph: {
    title: 'Server-Side Tracking Quote | Tag Specialist',
    description: 'Answer a few questions about your setup and get a price range for server-side tracking.',
    type: 'website',
    url: '/quote',
    siteName: 'TagSpecialist',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function QuotePage() {
  return <QuoteConfigurator />;
}
