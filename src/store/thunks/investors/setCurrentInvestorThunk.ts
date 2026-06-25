import type { AppThunk } from '../../store';
import { CurrentInvestorActions } from '../../current';
import { InvestorBuilderActions } from '../../builders';

type ResponseType = Promise<200>;

/**
 * Sets current investor from the normalized dump and resets studio UI flags.
 */
export const setCurrentInvestorThunk = (investorId: string): AppThunk<ResponseType> => {
  return (dispatch, getState): ResponseType => {
    const investor = getState().investors[investorId] ?? null;
    dispatch(InvestorBuilderActions.setLastOpenedInvestorId(investorId));
    dispatch(InvestorBuilderActions.setDetailLoadStatus('idle'));
    dispatch(CurrentInvestorActions.setCurrentInvestor(investor));
    dispatch(InvestorBuilderActions.setIsEditing(false));
    return Promise.resolve(200);
  };
};
