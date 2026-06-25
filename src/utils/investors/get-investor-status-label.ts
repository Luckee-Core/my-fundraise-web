import type { InvestorStatus } from '@/model/investor/InvestorStatus';

const LABELS: Record<InvestorStatus, string> = {
  not_contacted: 'Not Contacted',
  contacted: 'Contacted',
  contacted_lost: 'Contacted - Lost',
  intro: 'Intro',
};

/**
 * Human-readable label for an investor pipeline status.
 */
export const getInvestorStatusLabel = (status: InvestorStatus): string => LABELS[status];
