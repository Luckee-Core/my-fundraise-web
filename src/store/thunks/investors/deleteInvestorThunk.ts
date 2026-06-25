import type { AppThunk } from '../../store';
import { deleteInvestor } from '@/api';
import { InvestorsActions } from '../../dumps/investors';
import { InvestorContactsActions } from '../../dumps/investorContacts';
import { CurrentInvestorActions } from '../../current';
import { InvestorBuilderActions } from '../../builders';

type ResponseType = Promise<200 | 400 | 500>;

/**
 * Deletes an investor, cascaded contacts in Redux, and clears current if needed.
 */
export const deleteInvestorThunk = (investorId: string): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const res = await deleteInvestor(investorId);
    if (!res.success) {
      return 500;
    }

    dispatch(InvestorContactsActions.removeInvestorContactsForInvestor(investorId));
    dispatch(InvestorsActions.removeInvestor(investorId));
    const current = getState().currentInvestor;
    if (current?.id === investorId) {
      dispatch(CurrentInvestorActions.reset());
      dispatch(InvestorBuilderActions.setLastOpenedInvestorId(null));
      dispatch(InvestorBuilderActions.setDetailLoadStatus('idle'));
    }
    return 200;
  };
};
