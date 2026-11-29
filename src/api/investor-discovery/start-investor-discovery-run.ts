import { getExpressApiBaseUrl } from '@/config/api';
import type { InvestorDiscoveryInvestorType, InvestorDiscoveryRun, InvestorDiscoveryScope } from '@/model/investor-discovery';
import { requestApi, type ApiResult } from '../_shared';
import { mapInvestorDiscoveryRunFromApiRow, type InvestorDiscoveryRunApiRow } from './map-investor-discovery-api-rows';

export type StartInvestorDiscoveryRunBody = {
  userId: string;
  location: { city: string; state: string } | null;
  scope: InvestorDiscoveryScope;
  sectors: string[];
  stages: string[];
  investorTypes: InvestorDiscoveryInvestorType[];
  extraQueries: string[];
  maxQueries: number;
  resultsPerQuery: number;
  maxPagesPerSite: number;
};

/** POST /api/investor-discovery/runs — starts a background run and returns it as pending. */
export const startInvestorDiscoveryRun = async (
  body: StartInvestorDiscoveryRunBody,
): Promise<ApiResult<InvestorDiscoveryRun>> => {
  const result = await requestApi<InvestorDiscoveryRunApiRow>(`${getExpressApiBaseUrl()}/api/investor-discovery/runs`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  return result.success && result.data
    ? { ...result, data: mapInvestorDiscoveryRunFromApiRow(result.data) }
    : { ...result, data: undefined };
};
