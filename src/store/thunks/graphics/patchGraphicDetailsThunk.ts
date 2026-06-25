import { updateGraphic } from '@/api/graphics';
import { API_BASE_URL } from '@/config/api';
import type { AppThunk } from '@/store/types';
import { CurrentGraphicActions } from '@/store/current/currentGraphic';
import { GraphicsActions } from '@/store/dumps/graphics';

export type PatchGraphicDetailsThunkInput = {
  graphicId: string;
  title: string;
  canvasWidthPx: number;
  canvasHeightPx: number;
};

/**
 * Updates graphic title and canvas dimensions.
 */
export const patchGraphicDetailsThunk =
  (input: PatchGraphicDetailsThunkInput): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch, getState) => {
    const graphicId = input.graphicId.trim();
    if (!graphicId) {
      return 400;
    }

    const result = await updateGraphic(API_BASE_URL, graphicId, {
      title: input.title.trim() || 'Untitled graphic',
      canvasWidthPx: input.canvasWidthPx,
      canvasHeightPx: input.canvasHeightPx,
    });

    if (!result.success || !result.data) {
      return result.httpStatus === 400 ? 400 : 500;
    }

    dispatch(GraphicsActions.upsertGraphics([result.data]));
    if (getState().currentGraphic.id === graphicId) {
      dispatch(CurrentGraphicActions.setCurrentGraphic(result.data));
    }
    return 200;
  };
