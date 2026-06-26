import type { AppThunk } from '@/store';
import { seedDeckEBusinessContext } from '@/api/business-context';
import { getWorkspaceUserId } from '@/utils/auth';
import { BusinessContextBuilderActions } from '@/store/builders/businessContextBuilder';
import { loadBusinessContextThunk } from './loadBusinessContextThunk';

type SeedDeckEOptions = {
  includePitchDeck?: boolean;
};

/** Seeds Deck E business context (and optionally pitch deck) then reloads. */
export const seedDeckEThunk =
  (options: SeedDeckEOptions = {}): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    const userId = getWorkspaceUserId();
    if (!userId) {
      return 400;
    }

    dispatch(BusinessContextBuilderActions.setSeedStatus('loading'));
    const res = await seedDeckEBusinessContext(userId, options.includePitchDeck === true);
    if (!res.success) {
      dispatch(BusinessContextBuilderActions.setSeedStatus('error'));
      dispatch(BusinessContextBuilderActions.setError(res.error ?? 'Seed failed'));
      return 500;
    }

    dispatch(BusinessContextBuilderActions.setSeedStatus('success'));
    await dispatch(loadBusinessContextThunk());
    return 200;
  };
