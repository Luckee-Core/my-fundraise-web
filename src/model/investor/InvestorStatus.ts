/**
 * Pipeline status for an investor record (stored as the same string keys in the API).
 */
export const INVESTOR_STATUSES = [
  'not_contacted',
  'contacted',
  'contacted_lost',
  'intro',
] as const;

export type InvestorStatus = (typeof INVESTOR_STATUSES)[number];

export const DEFAULT_INVESTOR_STATUS: InvestorStatus = 'not_contacted';
