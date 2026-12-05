import type { Metadata } from 'next';
import PartnersSection from '@/components/partners/PartnersSection';

export const metadata: Metadata = {
  title: 'Agency Partner Program | White-Label Data Engineering',
  description: 'Become a TagSpecialist partner. White-label server-side tracking, BigQuery pipelines, and attribution modeling for marketing agencies.',
  alternates: {
    canonical: '/partners',
  },
  openGraph: {
    title: 'Agency Partner Program | White-Label Data Engineering | Tag Specialist',
    description: 'Become a TagSpecialist partner. White-label server-side tracking, BigQuery pipelines, and attribution modeling for marketing agencies.',
    type: 'website',
    url: '/partners',
    siteName: 'TagSpecialist',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function PartnersPage() {
  return (
    <div className="pt-20">
      <PartnersSection />
    </div>
  );
}
