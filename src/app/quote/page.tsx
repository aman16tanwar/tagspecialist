import type { Metadata } from 'next';
import QuoteConfigurator from '@/components/quote/QuoteConfigurator';

export const metadata: Metadata = {
  title: 'Server-Side Tracking Quote | Tag Specialist',
  description: 'Answer a few questions about your setup and get a price range for server-side tracking.',
  alternates: { canonical: '/quote' },
};

export default function QuotePage() {
  return <QuoteConfigurator />;
}
