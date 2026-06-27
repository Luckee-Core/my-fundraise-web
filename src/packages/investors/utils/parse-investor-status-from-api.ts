import {
  DEFAULT_INVESTOR_STATUS,
  INVESTOR_STATUSES,
  type InvestorStatus,
} from '@/model/investor/InvestorStatus';

/**
 * Maps API `status` (nullable or unknown) to a known {@link InvestorStatus}.
 */
export const parseInvestorStatusFromApi = (raw: string | null | undefined): InvestorStatus => {
  if (!raw) {
    return DEFAULT_INVESTOR_STATUS;
  }
  return (INVESTOR_STATUSES as readonly string[]).includes(raw) ? (raw as InvestorStatus) : DEFAULT_INVESTOR_STATUS;
};
