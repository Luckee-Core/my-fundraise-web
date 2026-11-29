import { getExpressApiBaseUrl } from '@/config/api';
import type { InvestorDiscoveryRun } from '@/model/investor-discovery';
import { requestApi, type ApiResult } from '../_shared';
import { mapInvestorDiscoveryRunFromApiRow, type InvestorDiscoveryRunApiRow } from './map-investor-discovery-api-rows';

/** GET /api/investor-discovery/runs?userId= — newest first. */
export const listInvestorDiscoveryRuns = async (userId: string): Promise<ApiResult<InvestorDiscoveryRun[]>> => {
  const result = await requestApi<InvestorDiscoveryRunApiRow[]>(
    `${getExpressApiBaseUrl()}/api/investor-discovery/runs?userId=${encodeURIComponent(userId)}`,
  );
  return result.success && result.data
    ? { ...result, data: result.data.map(mapInvestorDiscoveryRunFromApiRow) }
    : { ...result, data: undefined };
};
