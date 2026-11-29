import { getExpressApiBaseUrl } from '@/config/api';
import type { InvestorDiscoveryRun } from '@/model/investor-discovery';
import { requestApi, type ApiResult } from '../_shared';
import { mapInvestorDiscoveryRunFromApiRow, type InvestorDiscoveryRunApiRow } from './map-investor-discovery-api-rows';

/** POST /api/investor-discovery/runs/:runId/cancel — stops the run at the next item. */
export const cancelInvestorDiscoveryRun = async (runId: string): Promise<ApiResult<InvestorDiscoveryRun>> => {
  const result = await requestApi<InvestorDiscoveryRunApiRow>(
    `${getExpressApiBaseUrl()}/api/investor-discovery/runs/${encodeURIComponent(runId)}/cancel`,
    { method: 'POST' },
  );
  return result.success && result.data
    ? { ...result, data: mapInvestorDiscoveryRunFromApiRow(result.data) }
    : { ...result, data: undefined };
};
