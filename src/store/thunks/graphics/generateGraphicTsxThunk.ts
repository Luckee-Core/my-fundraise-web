import { generateGraphicTsx } from '@/api/graphics';
import { API_BASE_URL } from '@/config/api';
import type { AppThunk } from '@/store/types';
import { getWorkspaceUserId } from '@/utils/auth';
import { fetchGraphicsThunk } from './fetchGraphicsThunk';

export type GenerateGraphicTsxThunkInput = {
  graphicId: string;
  creativeBrief?: string;
};

/**
 * Queues Cursor TSX generation on Express (202).
 */
export const generateGraphicTsxThunk =
  (input: GenerateGraphicTsxThunkInput): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    const graphicId = input.graphicId.trim();
    if (!graphicId) {
      return 400;
    }

    const result = await generateGraphicTsx(
      API_BASE_URL,
      graphicId,
      input.creativeBrief?.trim() || undefined,
      getWorkspaceUserId(),
    );

    if (result.httpStatus === 400) {
      return 400;
    }
    if (!result.success || result.httpStatus !== 202) {
      return 500;
    }

    void dispatch(fetchGraphicsThunk());
    return 200;
  };
