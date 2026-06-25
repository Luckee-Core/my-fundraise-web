import type { AppThunk } from '../../store';
import { deleteInvestorContact } from '@/api';
import { InvestorContactsActions } from '../../dumps/investorContacts';

type ResponseType = Promise<200 | 400 | 500>;

/**
 * Deletes an investor contact by id from the API and dump.
 */
export const deleteInvestorContactThunk = (contactId: string): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    const res = await deleteInvestorContact(contactId);
    if (!res.success) {
      return 500;
    }

    dispatch(InvestorContactsActions.removeInvestorContact(contactId));
    return 200;
  };
};
