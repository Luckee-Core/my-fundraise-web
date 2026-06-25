import type { AppThunk } from '../../store';
import {
  createDefaultPitchDeckSlideContent,
  type CurrentPitchDeck,
  type PitchDeckSlide,
  type PitchDeckSlideContent,
  PITCH_DECK_SLIDE_ORDER,
} from '@/model/pitch-deck';
import { CurrentPitchDeckActions } from '../../current/currentPitchDeck';
import { PitchDeckBuilderActions } from '../../builders/pitchDeckBuilder';
import { PitchDeckSlidesActions } from '../../dumps/pitchDeckSlides';
import { getPitchDeckSlidesByPitchDeckId } from '@/api';
import { loadPitchDeckIntroSlideGraphicsThunk } from '../pitch-deck-intro-slide-graphics/loadPitchDeckIntroSlideGraphicsThunk';

type ResponseType = Promise<200 | 400 | 500>;

const hydrateSlides = (slides: PitchDeckSlide[]): PitchDeckSlideContent => {
  const base = createDefaultPitchDeckSlideContent();
  slides.forEach((slide) => {
    if (PITCH_DECK_SLIDE_ORDER.includes(slide.slideKey)) {
      base[slide.slideKey] = (slide.contentJson ?? {}) as any;
    }
  });
  return base;
};

export const selectPitchDeckThunk = (deckId: string): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const deck = getState().pitchDecks[deckId];
    if (!deck) return Promise.resolve(400);

    const slidesResponse = await getPitchDeckSlidesByPitchDeckId(deckId);
    if (!slidesResponse.success) return 500;
    const slides = slidesResponse.data ?? [];
    dispatch(PitchDeckSlidesActions.setPitchDeckSlides(slides));

    const next: CurrentPitchDeck = {
      ...deck,
      slides: slides.length > 0 ? hydrateSlides(slides) : createDefaultPitchDeckSlideContent(),
    };

    dispatch(CurrentPitchDeckActions.setCurrentPitchDeck(next));
    dispatch(PitchDeckBuilderActions.setSelectedDeckId(deckId));

    if (deck.deckType === 'intro_screener') {
      void dispatch(loadPitchDeckIntroSlideGraphicsThunk(deckId));
    }

    return Promise.resolve(200);
  };
};
