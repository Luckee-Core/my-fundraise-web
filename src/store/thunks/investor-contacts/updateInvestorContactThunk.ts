import type { AppThunk } from '../../store';
import { updateInvestorContact } from '@/api';
import type { UpdateInvestorContactBody } from '@/api/investor-contacts';
import { InvestorContactsActions } from '../../dumps/investorContacts';

type ResponseType = Promise<200 | 400 | 500>;

/**
 * PATCHes an investor contact and upserts the returned row.
 */
export const updateInvestorContactThunk = (
  contactId: string,
  body: UpdateInvestorContactBody
): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    const res = await updateInvestorContact(contactId, body);
    if (!res.success || !res.data) {
      return 500;
    }

    dispatch(InvestorContactsActions.upsertInvestorContact(res.data));
    return 200;
  };
};
