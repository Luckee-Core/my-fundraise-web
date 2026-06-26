import type { AppThunk } from '@/store';
import {
  createBusinessContextSection,
  type CreateBusinessContextSectionInput,
} from '@/api/business-context-sections';
import { BusinessContextSectionsActions } from '@/store/dumps/businessContextSections';

/** Creates a new business context section. */
export const createBusinessContextSectionThunk =
  (input: CreateBusinessContextSectionInput): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    const res = await createBusinessContextSection(input);
    if (!res.success || !res.data) {
      return 500;
    }
    dispatch(BusinessContextSectionsActions.upsertBusinessContextSection(res.data));
    return 200;
  };
