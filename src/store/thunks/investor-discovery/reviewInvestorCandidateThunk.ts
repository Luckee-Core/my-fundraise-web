import type { AppThunk } from '../../store';
import { InvestorCandidatesActions } from '../../dumps/investorCandidates';
import { InvestorDiscoveryBuilderActions } from '../../builders/investorDiscoveryBuilder';
import { reviewInvestorDiscoveryCandidate } from '@/api';
import { mapApiFailureToThunkStatus } from '@/api/_shared';

/** Accepts (creates an investor) or rejects a discovery candidate. */
export const reviewInvestorCandidateThunk = (
  candidateId: string,
  decision: 'accept' | 'reject',
): AppThunk<Promise<200 | 400 | 500>> => async (dispatch) => {
  dispatch(InvestorDiscoveryBuilderActions.setReviewingCandidateId(candidateId));
  dispatch(InvestorDiscoveryBuilderActions.setActionError(''));
  const result = await reviewInvestorDiscoveryCandidate(candidateId, decision);
  dispatch(InvestorDiscoveryBuilderActions.setReviewingCandidateId(''));
  if (!result.success || !result.data) {
    dispatch(InvestorDiscoveryBuilderActions.setActionError(result.error ?? 'Could not update the candidate'));
    return mapApiFailureToThunkStatus(result);
  }
  dispatch(InvestorCandidatesActions.upsertInvestorCandidate(result.data));
  return 200;
};
