import type { AppThunk } from '../../store';
import type { Investor } from '@/model/investor';
import { createInvestor } from '@/api';
import type { CreateInvestorBody } from '@/api/investors';
import { InvestorsActions } from '../../dumps/investors';

export type CreateInvestorThunkResult =
  | { status: 200; investor: Investor }
  | { status: 400 }
  | { status: 500 };

/**
 * Creates an investor via POST and upserts into the dump.
 */
export const createInvestorThunk = (
  body: CreateInvestorBody
): AppThunk<Promise<CreateInvestorThunkResult>> => {
  return async (dispatch): Promise<CreateInvestorThunkResult> => {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name) {
      return { status: 400 };
    }

    const res = await createInvestor({ ...body, name });
    if (!res.success || !res.data) {
      return { status: 500 };
    }

    dispatch(InvestorsActions.upsertInvestor(res.data));
    return { status: 200, investor: res.data };
  };
};
