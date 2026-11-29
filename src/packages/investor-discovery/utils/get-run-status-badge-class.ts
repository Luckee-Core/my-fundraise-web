import type { InvestorDiscoveryRunStatus } from '@/model/investor-discovery';

const BASE = 'inline-flex rounded-full px-2 py-0.5 text-xs font-medium';

/** Tailwind classes for a run status badge (gray dashboard palette, ADR 024). */
export const getRunStatusBadgeClass = (status: InvestorDiscoveryRunStatus): string => {
  if (status === 'completed') return `${BASE} bg-green-50 text-green-700`;
  if (status === 'failed' || status === 'cancelled') return `${BASE} bg-red-50 text-red-700`;
  return `${BASE} bg-blue-50 text-blue-700`;
};
