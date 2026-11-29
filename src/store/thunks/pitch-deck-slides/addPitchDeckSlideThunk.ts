import type { AppThunk } from '../../store';
import { createPitchDeckSlide } from '@/api';
import {
  PITCH_DECK_SLIDE_TEMPLATE_ORDER,
  getPitchDeckSlideTsx,
  type PitchDeckSlideTemplateKey,
} from '@/model/pitch-deck';
import { PitchDeckSlidesActions } from '../../dumps/pitchDeckSlides';
import { PitchDeckBuilderActions } from '../../builders/pitchDeckBuilder';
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

/** Creates a slide at the end of the deck and selects it. */
export const addPitchDeckSlideThunk = (
  payload: AddPitchDeckSlidePayload = {}
): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const currentPitchDeck = getState().currentPitchDeck;
    if (!currentPitchDeck) return 400;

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
    if (!response.success || !response.data) return 500;

    dispatch(PitchDeckSlidesActions.upsertPitchDeckSlide(response.data));
    dispatch(PitchDeckBuilderActions.closeAddSlideModal());

    const slide = response.data;
    const tsx =
      getPitchDeckSlideTsx(slide) ||
      getPitchDeckSlideTemplateTsx(slide.templateKey as PitchDeckSlideTemplateKey | null);
    dispatch(
      CurrentPitchDeckSlideEditorActions.hydrateForSlide({
        slideId: slide.id,
        tsx,
      })
    );
    return 200;
  };
};
