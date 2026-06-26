import type { AppThunk } from '@/store';
import { upsertBusinessFact, type UpsertBusinessFactInput } from '@/api/business-facts';
import { BusinessFactsActions } from '@/store/dumps/businessFacts';

/** Saves one business fact. */
export const saveBusinessFactThunk =
  (input: UpsertBusinessFactInput): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    const res = await upsertBusinessFact(input);
    if (!res.success || !res.data) {
      return 500;
    }
    dispatch(BusinessFactsActions.upsertBusinessFact(res.data));
    return 200;
  };
