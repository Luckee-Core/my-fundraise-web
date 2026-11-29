import { getExpressApiBaseUrl } from '@/config/api';
import type { InvestorDiscoveryRunDetail } from '@/model/investor-discovery';
import { requestApi, type ApiResult } from '../_shared';
import {
  mapInvestorDiscoveryRunDetailFromApiRow,
  type InvestorDiscoveryRunDetailApiRow,
} from './map-investor-discovery-api-rows';

/** GET /api/investor-discovery/runs/:runId — run with queries and sites. */
export const getInvestorDiscoveryRun = async (runId: string): Promise<ApiResult<InvestorDiscoveryRunDetail>> => {
  const result = await requestApi<InvestorDiscoveryRunDetailApiRow>(
    `${getExpressApiBaseUrl()}/api/investor-discovery/runs/${encodeURIComponent(runId)}`,
  );
  return result.success && result.data
    ? { ...result, data: mapInvestorDiscoveryRunDetailFromApiRow(result.data) }
    : { ...result, data: undefined };
};
