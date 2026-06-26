import type { AppThunk } from '@/store';
import { getBusinessContextSections } from '@/api/business-context-sections';
import { getBusinessFacts } from '@/api/business-facts';
import { getWorkspaceUserId } from '@/utils/auth';
import { BusinessContextSectionsActions } from '@/store/dumps/businessContextSections';
import { BusinessFactsActions } from '@/store/dumps/businessFacts';
import { BusinessContextBuilderActions } from '@/store/builders/businessContextBuilder';

/** Loads business context sections and facts for the workspace user. */
export const loadBusinessContextThunk = (): AppThunk<Promise<200 | 400 | 500>> => async (dispatch) => {
  const userId = getWorkspaceUserId();
  if (!userId) {
    dispatch(BusinessContextBuilderActions.setError('User id is required'));
    return 400;
  }

  dispatch(BusinessContextBuilderActions.setLoadStatus('loading'));
  dispatch(BusinessContextBuilderActions.setError(null));

  const [sectionsRes, factsRes] = await Promise.all([
    getBusinessContextSections(userId),
    getBusinessFacts(userId),
  ]);

  if (!sectionsRes.success || !sectionsRes.data) {
    dispatch(BusinessContextBuilderActions.setLoadStatus('error'));
    dispatch(BusinessContextBuilderActions.setError(sectionsRes.error ?? 'Failed to load sections'));
    return 500;
  }

  if (!factsRes.success || !factsRes.data) {
    dispatch(BusinessContextBuilderActions.setLoadStatus('error'));
    dispatch(BusinessContextBuilderActions.setError(factsRes.error ?? 'Failed to load facts'));
    return 500;
  }

  dispatch(BusinessContextSectionsActions.setBusinessContextSections(sectionsRes.data));
  dispatch(BusinessFactsActions.setBusinessFacts(factsRes.data));
  dispatch(BusinessContextBuilderActions.setLoadStatus('loaded'));
  return 200;
};
