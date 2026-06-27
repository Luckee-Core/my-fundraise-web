import type { AppThunk } from '../../store';
import type { CurrentPitchDeck } from '@/model/pitch-deck';
import { CurrentPitchDeckActions } from '../../current/currentPitchDeck';
import { CurrentPitchDeckSlideEditorActions } from '../../current/currentPitchDeckSlideEditor';
import { PitchDeckBuilderActions } from '../../builders/pitchDeckBuilder';
import { PitchDeckSlidesActions } from '../../dumps/pitchDeckSlides';
import { getPitchDeckSlidesByPitchDeckId } from '@/api';
import { selectPitchDeckSlideThunk } from '../pitch-deck-slides';

type ResponseType = Promise<200 | 400 | 500>;

export const selectPitchDeckThunk = (deckId: string): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const deck = getState().pitchDecks[deckId];
    if (!deck) return Promise.resolve(400);

    const slidesResponse = await getPitchDeckSlidesByPitchDeckId(deckId);
    if (!slidesResponse.success) return 500;
    const slides = slidesResponse.data ?? [];
    dispatch(PitchDeckSlidesActions.setPitchDeckSlides(slides));

    const next: CurrentPitchDeck = { ...deck };
    dispatch(CurrentPitchDeckActions.setCurrentPitchDeck(next));
    dispatch(PitchDeckBuilderActions.setSelectedDeckId(deckId));

    const firstSlide = [...slides].sort((a, b) => a.position - b.position)[0];
    if (firstSlide) {
      void dispatch(selectPitchDeckSlideThunk(firstSlide.id));
    } else {
      dispatch(CurrentPitchDeckSlideEditorActions.resetSlideEditorState());
    }

    return Promise.resolve(200);
  };
};
