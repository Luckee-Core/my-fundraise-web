import type { AppThunk } from '../../store';
import type { CurrentPitchDeck, PitchDeckType } from '@/model/pitch-deck';
import { PitchDeckBuilderActions } from '../../builders/pitchDeckBuilder';
import { PitchDecksActions } from '../../dumps/pitchDecks';
import { CurrentPitchDeckActions } from '../../current/currentPitchDeck';
import { createPitchDeck } from '@/api';
import { seedDefaultPitchDeckSlidesThunk, selectPitchDeckSlideThunk } from '../pitch-deck-slides';

type ResponseType = Promise<200 | 400 | 500>;

type CreatePitchDeckPayload = {
  name: string;
  deckType: PitchDeckType;
};

export const createPitchDeckThunk = (
  payload: CreatePitchDeckPayload
): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    try {
      dispatch(PitchDeckBuilderActions.setIsSaving(true));
      dispatch(PitchDeckBuilderActions.setErrorMessage(null));

      const response = await createPitchDeck({
        name: payload.name.trim() || 'Untitled pitch deck',
        deckType: payload.deckType,
        createdByUserId: null,
      });
      if (!response.success || !response.data) {
        dispatch(PitchDeckBuilderActions.setErrorMessage(response.error ?? 'Failed to create pitch deck'));
        dispatch(PitchDeckBuilderActions.setIsSaving(false));
        return 500;
      }
      const deck = response.data;

      const currentDeck: CurrentPitchDeck = { ...deck };

      dispatch(PitchDecksActions.upsertPitchDeck(deck));
      dispatch(CurrentPitchDeckActions.setCurrentPitchDeck(currentDeck));
      dispatch(PitchDeckBuilderActions.setSelectedDeckId(deck.id));

      const seedStatus = await dispatch(seedDefaultPitchDeckSlidesThunk(deck.id));
      const slides = Object.values(getState().pitchDeckSlides)
        .filter((slide) => slide.pitchDeckId === deck.id)
        .sort((a, b) => a.position - b.position);
      if (slides[0]) {
        await dispatch(selectPitchDeckSlideThunk(slides[0].id));
      }
      dispatch(PitchDeckBuilderActions.closeCreateModal());
      dispatch(PitchDeckBuilderActions.setIsSaving(false));
      return seedStatus === 200 ? 200 : 500;
    } catch (error: unknown) {
      dispatch(
        PitchDeckBuilderActions.setErrorMessage(
          error instanceof Error ? error.message : 'Failed to create pitch deck'
        )
      );
      dispatch(PitchDeckBuilderActions.setIsSaving(false));
      return 500;
    }
  };
};
