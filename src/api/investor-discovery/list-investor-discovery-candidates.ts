import { getExpressApiBaseUrl } from '@/config/api';
import type { InvestorCandidate } from '@/model/investor-discovery';
import { requestApi, type ApiResult } from '../_shared';
import { mapInvestorCandidateFromApiRow, type InvestorCandidateApiRow } from './map-investor-discovery-api-rows';

/** GET /api/investor-discovery/runs/:runId/candidates — with evidence, best fit first. */
export const listInvestorDiscoveryCandidates = async (runId: string): Promise<ApiResult<InvestorCandidate[]>> => {
  const result = await requestApi<InvestorCandidateApiRow[]>(
    `${getExpressApiBaseUrl()}/api/investor-discovery/runs/${encodeURIComponent(runId)}/candidates`,
  );
  return result.success && result.data
    ? { ...result, data: result.data.map(mapInvestorCandidateFromApiRow) }
    : { ...result, data: undefined };
};
