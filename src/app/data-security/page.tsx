import type { Metadata } from 'next';
import DataSecurity from '@/components/legal/DataSecurity';

export const metadata: Metadata = {
  title: 'Data Security',
  description: 'TagSpecialist Data Security - How we protect your data and maintain security standards.',
  alternates: {
    canonical: '/data-security',
  },
  openGraph: {
    title: 'Data Security | Tag Specialist',
    description: 'TagSpecialist Data Security - How we protect your data and maintain security standards.',
    type: 'website',
    url: '/data-security',
    siteName: 'TagSpecialist',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function DataSecurityPage() {
  return <DataSecurity />;
}
