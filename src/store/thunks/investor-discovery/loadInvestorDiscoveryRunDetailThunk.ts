import type { AppThunk } from '../../store';
import { InvestorDiscoveryRunsActions } from '../../dumps/investorDiscoveryRuns';
import { InvestorCandidatesActions } from '../../dumps/investorCandidates';
import { CurrentInvestorDiscoveryRunActions } from '../../current/currentInvestorDiscoveryRun';
import { InvestorDiscoveryBuilderActions } from '../../builders/investorDiscoveryBuilder';
import { getInvestorDiscoveryRun, listInvestorDiscoveryCandidates } from '@/api';
import { mapApiFailureToThunkStatus } from '@/api/_shared';

/**
 * Refreshes the open run (status, counts, queries, sites) and its candidates. The detail page calls
 * this on mount and on an interval while the run is active.
 */
export const loadInvestorDiscoveryRunDetailThunk = (): AppThunk<Promise<200 | 400 | 500>> => async (
  dispatch,
  getState,
) => {
  const current = getState().currentInvestorDiscoveryRun;
  if (!current) return 400;
  const runId = current.run.id;
  if (getState().investorDiscoveryBuilder.detailLoadStatus === 'idle') {
    dispatch(InvestorDiscoveryBuilderActions.setDetailLoadStatus('loading'));
  }

  const [detail, candidates] = await Promise.all([
    getInvestorDiscoveryRun(runId),
    listInvestorDiscoveryCandidates(runId),
  ]);
  if (!detail.success || !detail.data) {
    dispatch(InvestorDiscoveryBuilderActions.setDetailError(detail.error ?? 'Could not load the run'));
    dispatch(InvestorDiscoveryBuilderActions.setDetailLoadStatus('error'));
    return mapApiFailureToThunkStatus(detail);
  }
  if (getState().currentInvestorDiscoveryRun?.run.id !== runId) return 200;

  dispatch(CurrentInvestorDiscoveryRunActions.setCurrentInvestorDiscoveryRun(detail.data));
  dispatch(InvestorDiscoveryRunsActions.upsertInvestorDiscoveryRun(detail.data.run));
  if (candidates.success && candidates.data) {
    dispatch(InvestorCandidatesActions.setInvestorCandidates(candidates.data));
  }
  dispatch(InvestorDiscoveryBuilderActions.setDetailError(''));
  dispatch(InvestorDiscoveryBuilderActions.setDetailLoadStatus('ready'));
  return 200;
};
