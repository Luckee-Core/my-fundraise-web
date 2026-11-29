import type { AppThunk } from '../../store';
import { InvestorDiscoveryRunsActions } from '../../dumps/investorDiscoveryRuns';
import { InvestorCandidatesActions } from '../../dumps/investorCandidates';
import { CurrentInvestorDiscoveryRunActions } from '../../current/currentInvestorDiscoveryRun';
import { CurrentInvestorDiscoveryRunDraftActions } from '../../current/currentInvestorDiscoveryRunDraft';
import { InvestorDiscoveryBuilderActions } from '../../builders/investorDiscoveryBuilder';
import { startInvestorDiscoveryRun } from '@/api';
import { mapApiFailureToThunkStatus } from '@/api/_shared';
import { getWorkspaceUserId } from '@/utils/auth';
import { splitList } from '@/utils/string';

/**
 * Zero-arg save thunk (web ADR 012): reads `currentInvestorDiscoveryRunDraft`, starts the run,
 * and opens it as `currentInvestorDiscoveryRun` so the caller can navigate to the detail page.
 */
export const startInvestorDiscoveryRunThunk = (): AppThunk<Promise<200 | 400 | 500>> => async (dispatch, getState) => {
  const draft = getState().currentInvestorDiscoveryRunDraft;
  const userId = getWorkspaceUserId();
  if (!userId) {
    dispatch(InvestorDiscoveryBuilderActions.setSaveError('Set NEXT_PUBLIC_DEV_USER_ID in .env.local'));
    dispatch(InvestorDiscoveryBuilderActions.setSaveStatus('error'));
    return 400;
  }
  dispatch(InvestorDiscoveryBuilderActions.setSaveStatus('saving'));
  dispatch(InvestorDiscoveryBuilderActions.setSaveError(''));

  const city = draft.city.trim();
  const state = draft.state.trim();
  const result = await startInvestorDiscoveryRun({
    userId,
    location: city || state ? { city, state } : null,
    scope: draft.includeNational ? 'local_and_national' : 'local',
    sectors: splitList(draft.sectorsText),
    stages: splitList(draft.stagesText),
    investorTypes: draft.investorTypes,
    extraQueries: splitList(draft.extraQueriesText),
    maxQueries: draft.maxQueries,
    resultsPerQuery: draft.resultsPerQuery,
    maxPagesPerSite: draft.maxPagesPerSite,
  });
  if (!result.success || !result.data) {
    dispatch(InvestorDiscoveryBuilderActions.setSaveError(result.error ?? 'Could not start the search'));
    dispatch(InvestorDiscoveryBuilderActions.setSaveStatus('error'));
    return mapApiFailureToThunkStatus(result);
  }

  dispatch(InvestorDiscoveryRunsActions.upsertInvestorDiscoveryRun(result.data));
  dispatch(InvestorCandidatesActions.reset());
  dispatch(CurrentInvestorDiscoveryRunActions.setCurrentInvestorDiscoveryRun({ run: result.data, queries: [], sites: [] }));
  dispatch(InvestorDiscoveryBuilderActions.setSaveStatus('success'));
  dispatch(InvestorDiscoveryBuilderActions.closeStartRunModal());
  dispatch(CurrentInvestorDiscoveryRunDraftActions.reset());
  return 200;
};
