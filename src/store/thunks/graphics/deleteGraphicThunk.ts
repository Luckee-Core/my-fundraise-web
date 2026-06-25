import { deleteGraphic } from '@/api/graphics';
import { API_BASE_URL } from '@/config/api';
import type { AppThunk } from '@/store/types';
import { CurrentGraphicActions } from '@/store/current/currentGraphic';
import { GraphicsActions } from '@/store/dumps/graphics';

/**
 * Deletes a graphic on the server and removes it from Redux.
 */
export const deleteGraphicThunk =
  (graphicId: string): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch, getState) => {
    const id = graphicId.trim();
    if (!id) {
      return 400;
    }

    const result = await deleteGraphic(API_BASE_URL, id);
    if (!result.success) {
      return result.httpStatus === 400 ? 400 : 500;
    }

    dispatch(GraphicsActions.removeGraphic(id));
    if (getState().currentGraphic.id === id) {
      dispatch(CurrentGraphicActions.resetCurrentGraphic());
    }
    return 200;
  };
