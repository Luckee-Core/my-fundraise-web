import { patchGraphicStudioDraft } from '@/api/graphics';
import { API_BASE_URL } from '@/config/api';
import type { AppThunk } from '@/store/types';
import { CurrentGraphicActions } from '@/store/current/currentGraphic';
import { CurrentStudioEditorActions } from '@/store/current/currentStudioEditor';
import { GraphicsActions } from '@/store/dumps/graphics';

/**
 * Persists TSX from currentStudioEditor into metadata.studioDraft.
 */
export const saveGraphicStudioDraftThunk =
  (): AppThunk<Promise<200 | 400 | 500>> => async (dispatch, getState) => {
    const state = getState();
    const graphicId = state.currentGraphic.id;
    if (!graphicId) {
      return 400;
    }

    const tsx = state.currentStudioEditor.tsxDraft;
    dispatch(CurrentStudioEditorActions.setIsSavingDraft(true));
    try {
      const result = await patchGraphicStudioDraft(API_BASE_URL, graphicId, { tsx });
      if (!result.success || !result.data) {
        return 500;
      }

      const current = getState().currentGraphic;
      if (current.id !== graphicId) {
        return 500;
      }

      const nextGraphic = {
        ...current,
        metadata: result.data.metadata,
        updatedAt: result.data.updatedAt,
      };
      dispatch(CurrentGraphicActions.setCurrentGraphic(nextGraphic));
      dispatch(GraphicsActions.upsertGraphics([nextGraphic]));
      dispatch(CurrentStudioEditorActions.syncTsxBaselineAfterSave());
      return 200;
    } finally {
      dispatch(CurrentStudioEditorActions.setIsSavingDraft(false));
    }
  };
