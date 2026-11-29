import type { InvestorDiscoveryRunStatus } from '@/model/investor-discovery';

const LABELS: Record<InvestorDiscoveryRunStatus, string> = {
  pending: 'Queued',
  searching: 'Searching Google',
  crawling: 'Reading sites',
  parsing: 'Extracting investors',
  scoring: 'Scoring fit',
  completed: 'Completed',
  failed: 'Failed',
  cancelled: 'Cancelled',
};

/** Human label for a discovery run status. */
export const getRunStatusLabel = (status: InvestorDiscoveryRunStatus): string => LABELS[status];
