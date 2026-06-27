import type { AppThunk } from '../../store';
import { createPitchDeckSlide, deletePitchDeckSlide, reorderPitchDeckSlides, updatePitchDeckSlide } from '@/api';
import {
  PITCH_DECK_SLIDE_TEMPLATE_ORDER,
  getPitchDeckSlideTsx,
  type PitchDeckSlideTemplateKey,
} from '@/model/pitch-deck';
import { PitchDeckBuilderActions } from '../../builders/pitchDeckBuilder';
import { PitchDeckSlidesActions } from '../../dumps/pitchDeckSlides';
import { CurrentPitchDeckSlideEditorActions } from '../../current/currentPitchDeckSlideEditor';
import {
  getPitchDeckSlideTemplateLabel,
  getPitchDeckSlideTemplateTsx,
} from '@/packages/pitch-decks/templates';

type ResponseType = Promise<200 | 400 | 500>;

/** Inserts all 12 default template slides for a new deck. */
export const seedDefaultPitchDeckSlidesThunk = (deckId: string): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    const results = await Promise.all(
      PITCH_DECK_SLIDE_TEMPLATE_ORDER.map((templateKey, position) =>
        createPitchDeckSlide({
          pitchDeckId: deckId,
          title: getPitchDeckSlideTemplateLabel(templateKey),
          templateKey,
          contentJson: { tsx: getPitchDeckSlideTemplateTsx(templateKey) },
          position,
        })
      )
    );
    const failed = results.find((result) => !result.success);
    if (failed) return 500;
    results.forEach((result) => {
      if (result.success && result.data) {
        dispatch(PitchDeckSlidesActions.upsertPitchDeckSlide(result.data));
      }
    });
    return 200;
  };
};

export type AddPitchDeckSlidePayload = {
  templateKey?: PitchDeckSlideTemplateKey | null;
  title?: string;
};

/** Creates a slide at the end of the deck. */
export const addPitchDeckSlideThunk = (
  payload: AddPitchDeckSlidePayload = {}
): AppThunk<Promise<string | null>> => {
  return async (dispatch, getState): Promise<string | null> => {
    const currentPitchDeck = getState().currentPitchDeck;
    if (!currentPitchDeck) return null;

    const slides = Object.values(getState().pitchDeckSlides)
      .filter((slide) => slide.pitchDeckId === currentPitchDeck.id)
      .sort((a, b) => a.position - b.position);

    const templateKey = payload.templateKey ?? null;
    const title =
      payload.title?.trim() ||
      getPitchDeckSlideTemplateLabel(templateKey as PitchDeckSlideTemplateKey | null);
    const position = slides.length;

    const response = await createPitchDeckSlide({
      pitchDeckId: currentPitchDeck.id,
      title,
      templateKey,
      contentJson: { tsx: getPitchDeckSlideTemplateTsx(templateKey as PitchDeckSlideTemplateKey | null) },
      position,
    });
    if (!response.success || !response.data) return null;

    dispatch(PitchDeckSlidesActions.upsertPitchDeckSlide(response.data));
    dispatch(PitchDeckBuilderActions.closeAddSlideModal());
    return response.data.id;
  };
};

/** Deletes a slide row and clears editor if it was active. */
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
