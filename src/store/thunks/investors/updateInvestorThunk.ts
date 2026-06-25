import type { AppThunk } from '../../store';
import { updateInvestor } from '@/api';
import type { UpdateInvestorBody } from '@/api/investors';
import { InvestorsActions } from '../../dumps/investors';
import { CurrentInvestorActions } from '../../current';

type ResponseType = Promise<200 | 400 | 500>;

/**
 * PATCHes an investor and syncs dump + current slice when ids match.
 */
export const updateInvestorThunk = (
  investorId: string,
  body: UpdateInvestorBody
): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const res = await updateInvestor(investorId, body);
    if (!res.success || !res.data) {
      return 500;
    }

    dispatch(InvestorsActions.upsertInvestor(res.data));
    const current = getState().currentInvestor;
    if (current?.id === investorId) {
      dispatch(CurrentInvestorActions.setCurrentInvestor(res.data));
    }
    return 200;
  };
};
