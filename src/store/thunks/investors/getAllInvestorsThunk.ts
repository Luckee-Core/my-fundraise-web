import type { AppThunk } from '../../store';
import { InvestorsActions } from '../../dumps/investors';
import { InvestorContactsActions } from '../../dumps/investorContacts';
import { getAllInvestors, getInvestorContacts } from '@/api';

type ResponseType = Promise<200 | 500>;

/**
 * Minimal investor bootstrap thunk.
 * Keeps investor implementation intentionally lightweight for now.
 */
export const getAllInvestorsThunk = (): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    const [investorsResponse, contactsResponse] = await Promise.all([
      getAllInvestors(),
      getInvestorContacts(),
    ]);

    if (!investorsResponse.success) {
      return 500;
    }

    dispatch(InvestorsActions.setInvestors(investorsResponse.data ?? []));

    if (!contactsResponse.success) {
      console.error('getAllInvestorsThunk: investor contacts request failed:', contactsResponse.error);
      dispatch(InvestorContactsActions.setInvestorContacts([]));
      return 500;
    }

    dispatch(InvestorContactsActions.setInvestorContacts(contactsResponse.data ?? []));
    return 200;
  };
};
