import type { AppThunk } from '../../store';
import { InvestorDiscoveryRunsActions } from '../../dumps/investorDiscoveryRuns';
import { InvestorDiscoveryBuilderActions } from '../../builders/investorDiscoveryBuilder';
import { listInvestorDiscoveryRuns } from '@/api';
import { mapApiFailureToThunkStatus } from '@/api/_shared';
import { getWorkspaceUserId } from '@/utils/auth';

/** Loads the workspace's discovery runs into the dump. */
export const listInvestorDiscoveryRunsThunk = (): AppThunk<Promise<200 | 400 | 500>> => async (dispatch) => {
  dispatch(InvestorDiscoveryBuilderActions.setListLoadStatus('loading'));
  const result = await listInvestorDiscoveryRuns(getWorkspaceUserId());
  if (!result.success || !result.data) {
    dispatch(InvestorDiscoveryBuilderActions.setListLoadStatus('error'));
    return mapApiFailureToThunkStatus(result);
  }
  dispatch(InvestorDiscoveryRunsActions.setInvestorDiscoveryRuns(result.data));
  dispatch(InvestorDiscoveryBuilderActions.setListLoadStatus('ready'));
  return 200;
};
