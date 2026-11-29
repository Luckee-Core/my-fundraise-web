import { getExpressApiBaseUrl } from '@/config/api';
import type { InvestorCandidate } from '@/model/investor-discovery';
import { requestApi, type ApiResult } from '../_shared';
import { mapInvestorCandidateFromApiRow, type InvestorCandidateApiRow } from './map-investor-discovery-api-rows';

/**
 * POST /api/investor-discovery/candidates/:id/{accept|reject}. Accept creates an investor
 * (or marks the candidate merged when it already matches one). Returns the updated candidate.
 */
export const reviewInvestorDiscoveryCandidate = async (
  candidateId: string,
  decision: 'accept' | 'reject',
): Promise<ApiResult<InvestorCandidate>> => {
  const result = await requestApi<{ candidate: InvestorCandidateApiRow }>(
    `${getExpressApiBaseUrl()}/api/investor-discovery/candidates/${encodeURIComponent(candidateId)}/${decision}`,
    { method: 'POST' },
  );
  return result.success && result.data
    ? { ...result, data: mapInvestorCandidateFromApiRow(result.data.candidate) }
    : { ...result, data: undefined };
};
