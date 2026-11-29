import type { AppThunk } from '../../store';
import { InvestorDiscoveryBuilderActions } from '../../builders/investorDiscoveryBuilder';
import { cancelInvestorDiscoveryRun } from '@/api';
import { mapApiFailureToThunkStatus } from '@/api/_shared';
import { loadInvestorDiscoveryRunDetailThunk } from './loadInvestorDiscoveryRunDetailThunk';

/** Asks the server to stop the open run, then refreshes it. */
export const cancelInvestorDiscoveryRunThunk = (): AppThunk<Promise<200 | 400 | 500>> => async (dispatch, getState) => {
  const current = getState().currentInvestorDiscoveryRun;
  if (!current) return 400;
  dispatch(InvestorDiscoveryBuilderActions.setActionError(''));
  const result = await cancelInvestorDiscoveryRun(current.run.id);
  if (!result.success) {
    dispatch(InvestorDiscoveryBuilderActions.setActionError(result.error ?? 'Could not stop the run'));
    return mapApiFailureToThunkStatus(result);
  }
  return dispatch(loadInvestorDiscoveryRunDetailThunk());
};
