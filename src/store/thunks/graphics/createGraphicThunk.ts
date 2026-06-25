import { createGraphic } from '@/api/graphics';
import { API_BASE_URL } from '@/config/api';
import type { AppThunk } from '@/store/types';
import { CurrentGraphicActions } from '@/store/current/currentGraphic';
import { fetchGraphicsThunk } from './fetchGraphicsThunk';

export type CreateGraphicThunkInput = {
  title: string;
  canvasWidthPx: number;
  canvasHeightPx: number;
  creativeBrief?: string;
};

/**
 * Creates a graphic on the server and refreshes the list.
 */
export const createGraphicThunk =
  (input: CreateGraphicThunkInput): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch, getState) => {
    const title = input.title.trim() || 'Untitled graphic';
    const result = await createGraphic(API_BASE_URL, {
      title,
      canvasWidthPx: input.canvasWidthPx,
      canvasHeightPx: input.canvasHeightPx,
      creativeBrief: input.creativeBrief?.trim() || undefined,
    });

    if (!result.success || !result.data?.id) {
      return result.httpStatus === 400 ? 400 : 500;
    }

    await dispatch(fetchGraphicsThunk());
    const graphic = getState().graphics[result.data.id];
    if (graphic) {
      dispatch(CurrentGraphicActions.setCurrentGraphic(graphic));
    }

    return 200;
  };
