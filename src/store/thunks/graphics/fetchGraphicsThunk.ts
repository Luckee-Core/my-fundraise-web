import { listGraphics } from '@/api/graphics';
import { API_BASE_URL } from '@/config/api';
import type { AppThunk } from '@/store/types';
import { GraphicsBuilderActions } from '@/store/builders/graphicsBuilder';
import { GraphicsActions } from '@/store/dumps/graphics';

/**
 * Loads graphics from Express `/api/data/graphics`.
 */
export const fetchGraphicsThunk = (): AppThunk<Promise<200 | 500>> => async (dispatch) => {
  dispatch(GraphicsBuilderActions.setListLoadStatus('loading'));
  dispatch(GraphicsBuilderActions.setListError(null));

  const result = await listGraphics(API_BASE_URL);
  if (!result.success || !result.data) {
    dispatch(GraphicsBuilderActions.setListLoadStatus('error'));
    dispatch(GraphicsBuilderActions.setListError(result.error ?? 'Failed to load graphics'));
    return 500;
  }

  dispatch(GraphicsActions.setGraphics(result.data));
  dispatch(GraphicsBuilderActions.setListLoadStatus('idle'));
  return 200;
};
