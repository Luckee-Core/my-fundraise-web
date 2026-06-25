import type { AppThunk } from '../../store';
import { getInvestorById, getInvestorContacts } from '@/api';
import { InvestorsActions } from '../../dumps/investors';
import { InvestorContactsActions } from '../../dumps/investorContacts';
import { CurrentInvestorActions } from '../../current';
import { InvestorBuilderActions } from '../../builders';

type ResponseType = Promise<200 | 404 | 500>;

/**
 * Loads one investor and its contacts from the API into dumps + current investor.
 */
export const loadInvestorDetailThunk = (investorId: string): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    dispatch(InvestorBuilderActions.setDetailLoadStatus('loading'));

    const [invRes, contactsRes] = await Promise.all([
      getInvestorById(investorId),
      getInvestorContacts(investorId),
    ]);

    if (!invRes.success || !invRes.data) {
      dispatch(CurrentInvestorActions.setCurrentInvestor(null));
      dispatch(InvestorBuilderActions.setDetailLoadStatus('error'));
      return 404;
    }

    dispatch(InvestorsActions.upsertInvestor(invRes.data));
    dispatch(CurrentInvestorActions.setCurrentInvestor(invRes.data));

    if (!contactsRes.success || !contactsRes.data) {
      console.error('❌ loadInvestorDetailThunk: contacts failed; showing investor without contacts list');
      dispatch(
        InvestorContactsActions.replaceInvestorContactsForInvestor({
          investorId,
          contacts: [],
        })
      );
      dispatch(InvestorBuilderActions.setDetailLoadStatus('ready'));
      return 500;
    }

    dispatch(
      InvestorContactsActions.replaceInvestorContactsForInvestor({
        investorId,
        contacts: contactsRes.data,
      })
    );
    dispatch(InvestorBuilderActions.setDetailLoadStatus('ready'));
    return 200;
  };
};
