import type { AppThunk } from '../../store';
import type { InvestorDiscoveryStage } from '@/model/investor-discovery';
import { InvestorDiscoveryBuilderActions } from '../../builders/investorDiscoveryBuilder';
import { rerunInvestorDiscoveryStage } from '@/api';
import { mapApiFailureToThunkStatus } from '@/api/_shared';
import { loadInvestorDiscoveryRunDetailThunk } from './loadInvestorDiscoveryRunDetailThunk';

/** Re-runs the open run from `stage` (crawl / parse / fit) and refreshes it so polling resumes. */
export const rerunInvestorDiscoveryStageThunk = (
  stage: InvestorDiscoveryStage,
): AppThunk<Promise<200 | 400 | 500>> => async (dispatch, getState) => {
  const current = getState().currentInvestorDiscoveryRun;
  if (!current) return 400;
  dispatch(InvestorDiscoveryBuilderActions.setActionError(''));
  const result = await rerunInvestorDiscoveryStage(current.run.id, stage);
  if (!result.success) {
    dispatch(InvestorDiscoveryBuilderActions.setActionError(result.error ?? 'Could not re-run the stage'));
    return mapApiFailureToThunkStatus(result);
  }
  return dispatch(loadInvestorDiscoveryRunDetailThunk());
};
