import type { Metadata } from 'next';
import { LearnPage } from '@/packages/learn';
import { LEARN_PAGE_DESCRIPTION, LEARN_PAGE_TITLE } from '@/packages/learn/content/learn-content';

export const metadata: Metadata = {
  title: { absolute: LEARN_PAGE_TITLE },
  description: LEARN_PAGE_DESCRIPTION,
};

export default function Page() {
  return <LearnPage />;
}
