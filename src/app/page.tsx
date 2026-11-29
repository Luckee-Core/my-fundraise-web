import type { Metadata } from 'next';
import { MarketingLanding } from '@/packages/landing';

export const metadata: Metadata = {
  title: 'My Fundraise — Open-source fundraise CRM',
  description:
    'Self-host a fundraise CRM: investor pipeline, graphics TSX studio, and pitch deck slide coach. Next.js + Express + your Postgres.',
  openGraph: {
    title: 'My Fundraise',
    description:
      'Investor pipeline, carousel graphics studio, and pitch deck AI coach — open source, on your own Postgres.',
    type: 'website',
  },
};

export default function HomePage() {
  return <MarketingLanding />;
}
