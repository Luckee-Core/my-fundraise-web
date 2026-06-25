import type { AppThunk } from '@/store/types';
import { GraphicsBuilderActions } from '@/store/builders/graphicsBuilder';
import { createGraphicThunk } from './createGraphicThunk';
import { generateGraphicTsxThunk } from './generateGraphicTsxThunk';

export type CreateAndGenerateGraphicThunkInput = {
  title: string;
  canvasWidthPx: number;
  canvasHeightPx: number;
  creativeBrief: string;
};

/**
 * Creates a graphic then queues Cursor TSX generation.
 */
export const createAndGenerateGraphicThunk =
  (input: CreateAndGenerateGraphicThunkInput): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch, getState) => {
    const creativeBrief = input.creativeBrief.trim();
    if (!creativeBrief) {
      return 400;
    }

    dispatch(GraphicsBuilderActions.setIsGenerating(true));
    try {
      const createStatus = await dispatch(
        createGraphicThunk({
          title: input.title,
          canvasWidthPx: input.canvasWidthPx,
          canvasHeightPx: input.canvasHeightPx,
          creativeBrief,
        }),
      );
      if (createStatus !== 200) {
        return createStatus;
      }

      const graphicId = getState().currentGraphic.id;
      if (!graphicId) {
        return 500;
      }

      return dispatch(generateGraphicTsxThunk({ graphicId, creativeBrief }));
    } finally {
      dispatch(GraphicsBuilderActions.setIsGenerating(false));
    }
  };
