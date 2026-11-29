import type { AppThunk } from '../../store';
import { createPitchDeckSlide, deletePitchDeckSlide, reorderPitchDeckSlides, updatePitchDeckSlide } from '@/api';
import {
  getPitchDeckSlideTsx,
  type PitchDeckSlideTemplateKey,
} from '@/model/pitch-deck';
import { PitchDeckBuilderActions } from '../../builders/pitchDeckBuilder';
import { PitchDeckSlidesActions } from '../../dumps/pitchDeckSlides';
import { CurrentPitchDeckSlideEditorActions } from '../../current/currentPitchDeckSlideEditor';
import {
  getPitchDeckSlideTemplateTsx,
} from '@/packages/pitch-decks/templates';
export {
  addPitchDeckSlideThunk,
  seedDefaultPitchDeckSlidesThunk,
  type AddPitchDeckSlidePayload,
} from './addPitchDeckSlideThunk';

type ResponseType = Promise<200 | 400 | 500>;
export const removePitchDeckSlideThunk = (slideId: string): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const response = await deletePitchDeckSlide(slideId);
    if (!response.success) return 500;

    dispatch(PitchDeckSlidesActions.removePitchDeckSlide(slideId));
    if (getState().currentPitchDeckSlideEditor.activeSlideId === slideId) {
      dispatch(CurrentPitchDeckSlideEditorActions.resetSlideEditorState());
    }
    return 200;
  };
};

/** Reorders slides by id list and updates local positions. */
export const reorderPitchDeckSlidesThunk = (orderedSlideIds: string[]): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const currentPitchDeck = getState().currentPitchDeck;
    if (!currentPitchDeck) return 400;

    const response = await reorderPitchDeckSlides({
      pitchDeckId: currentPitchDeck.id,
      slideIds: orderedSlideIds,
    });
    if (!response.success) return 500;

    orderedSlideIds.forEach((slideId, position) => {
      const slide = getState().pitchDeckSlides[slideId];
      if (slide) {
        dispatch(PitchDeckSlidesActions.upsertPitchDeckSlide({ ...slide, position }));
      }
    });
    return 200;
  };
};

/** Persists TSX draft for the active slide. */
export const savePitchDeckSlideTsxThunk = (): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const { activeSlideId, tsxDraft } = getState().currentPitchDeckSlideEditor;
    const slide = getState().pitchDeckSlides[activeSlideId];
    if (!slide) return 400;

    dispatch(CurrentPitchDeckSlideEditorActions.setIsSaving(true));
    const response = await updatePitchDeckSlide({
      id: slide.id,
      contentJson: { ...slide.contentJson, tsx: tsxDraft },
    });
    dispatch(CurrentPitchDeckSlideEditorActions.setIsSaving(false));

    if (!response.success || !response.data) return 500;
    dispatch(PitchDeckSlidesActions.upsertPitchDeckSlide(response.data));
    dispatch(CurrentPitchDeckSlideEditorActions.syncTsxBaselineAfterSave());
    return 200;
  };
};

/** Hydrates editor state from a slide row, using template fallback when tsx is missing. */
export const selectPitchDeckSlideThunk = (slideId: string): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const slide = getState().pitchDeckSlides[slideId];
    if (!slide) return 400;

    const tsx =
      getPitchDeckSlideTsx(slide) ||
      getPitchDeckSlideTemplateTsx(slide.templateKey as PitchDeckSlideTemplateKey | null);

    dispatch(
      CurrentPitchDeckSlideEditorActions.hydrateForSlide({
        slideId,
        tsx,
      })
    );
    return 200;
  };
};

/** Saves dirty TSX if needed, then selects another slide. */
export const switchPitchDeckSlideThunk = (slideId: string): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const editor = getState().currentPitchDeckSlideEditor;
    if (editor.activeSlideId && editor.tsxDraft !== editor.tsxBaselineForPreview) {
      const saveStatus = await dispatch(savePitchDeckSlideTsxThunk());
      if (saveStatus !== 200) return saveStatus;
    }
    return dispatch(selectPitchDeckSlideThunk(slideId));
  };
};
