import { getExpressApiBaseUrl } from '@/config/api';
import type { InvestorDiscoveryStage } from '@/model/investor-discovery';
import { requestApi, type ApiResult } from '../_shared';

/** POST /api/investor-discovery/runs/:runId/rerun — re-run crawl, parse, or fit in the background. */
export const rerunInvestorDiscoveryStage = async (
  runId: string,
  stage: InvestorDiscoveryStage,
): Promise<ApiResult<unknown>> =>
  requestApi<unknown>(`${getExpressApiBaseUrl()}/api/investor-discovery/runs/${encodeURIComponent(runId)}/rerun`, {
    method: 'POST',
    body: JSON.stringify({ stage }),
  });
