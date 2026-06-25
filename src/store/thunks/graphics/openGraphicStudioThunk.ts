import type { Graphic } from '@/api/graphics';
import type { AppThunk } from '@/store/types';
import { CurrentGraphicActions } from '@/store/current/currentGraphic';

/**
 * Sets the active graphic for the studio.
 */
export const openGraphicStudioThunk =
  (graphic: Graphic): AppThunk<Promise<200>> =>
  async (dispatch) => {
    dispatch(CurrentGraphicActions.setCurrentGraphic(graphic));
    return 200;
  };
