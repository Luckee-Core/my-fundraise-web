import type { AppThunk } from '@/store/types';
import { CurrentGraphicActions } from '@/store/current/currentGraphic';
import { openGraphicStudioThunk } from './openGraphicStudioThunk';

/**
 * Opens studio for a graphic id from the dump.
 */
export const openGraphicStudioByIdThunk =
  (graphicId: string): AppThunk<Promise<200 | 400>> =>
  async (dispatch, getState) => {
    const graphic = getState().graphics[graphicId];
    if (!graphic) {
      return 400;
    }
    await dispatch(openGraphicStudioThunk(graphic));
    return 200;
  };
