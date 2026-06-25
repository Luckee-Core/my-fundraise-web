import type { AppThunk } from '../../store';
import { createInvestorContact } from '@/api';
import type { CreateInvestorContactBody } from '@/api/investor-contacts';
import { InvestorContactsActions } from '../../dumps/investorContacts';

type ResponseType = Promise<200 | 400 | 500>;

/**
 * POSTs a new investor contact and upserts into the dump.
 */
export const createInvestorContactThunk = (
  body: CreateInvestorContactBody
): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    if (!body.investorId || !name || !email) {
      return 400;
    }

    try {
      const res = await createInvestorContact({ ...body, name, email });
      if (!res.success || !res.data) {
        return 500;
      }

      dispatch(InvestorContactsActions.upsertInvestorContact(res.data));
      return 200;
    } catch (error) {
      console.error('❌ createInvestorContactThunk:', error);
      return 500;
    }
  };
};
