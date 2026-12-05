import type { Metadata } from 'next';
import PrivacyPolicy from '@/components/legal/PrivacyPolicy';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'TagSpecialist Privacy Policy - How we collect, use, and protect your data.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Tag Specialist',
    description: 'TagSpecialist Privacy Policy - How we collect, use, and protect your data.',
    type: 'website',
    url: '/privacy-policy',
    siteName: 'TagSpecialist',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
