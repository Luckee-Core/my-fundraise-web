import type { AppThunk } from '../../store';
import { InvestorCandidatesActions } from '../../dumps/investorCandidates';
import { CurrentInvestorDiscoveryRunActions } from '../../current/currentInvestorDiscoveryRun';
import { InvestorDiscoveryBuilderActions } from '../../builders/investorDiscoveryBuilder';

/**
 * Sets `currentInvestorDiscoveryRun` from the dump before navigating to the detail page (web ADR 008).
 * The detail page then loads queries, sites, and candidates.
 */
export const openInvestorDiscoveryRunThunk = (runId: string): AppThunk<Promise<200 | 400 | 500>> => async (
  dispatch,
  getState,
) => {
  const run = getState().investorDiscoveryRuns[runId];
  if (!run) return 400;
  dispatch(InvestorCandidatesActions.reset());
  dispatch(InvestorDiscoveryBuilderActions.setDetailLoadStatus('idle'));
  dispatch(InvestorDiscoveryBuilderActions.setActionError(''));
  dispatch(CurrentInvestorDiscoveryRunActions.setCurrentInvestorDiscoveryRun({ run, queries: [], sites: [] }));
  return 200;
};
