import type { AppThunk } from '../../store';
import type { CreateInvestorBody } from '@/api/investors';
import { createInvestor } from '@/api';
import { InvestorsActions } from '../../dumps/investors';
import { InvestorBuilderActions } from '../../builders/investorBuilder';

type ResponseType = Promise<200 | 400 | 500>;

/**
 * Creates an investor via POST and upserts into the dump.
 */
export const createInvestorThunk = (body: CreateInvestorBody): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name) {
      return 400;
    }

    const res = await createInvestor({ ...body, name });
    if (!res.success || !res.data) {
      return 500;
    }

    dispatch(InvestorsActions.upsertInvestor(res.data));
    dispatch(InvestorBuilderActions.setLastCreatedInvestorId(res.data.id));
    return 200;
  };
};
