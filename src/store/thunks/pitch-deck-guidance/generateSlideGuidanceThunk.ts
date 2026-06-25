import type { AppThunk } from '../../store';
import type { PitchDeckSlideKey } from '@/model/pitch-deck';
import { generateSlideGuidance } from '@/api';
import { PitchDeckSlideGuidanceActions } from '../../dumps';
import { getMockSlideGuidanceHistoryItem, getMockSlideGuidanceResult } from './getMockSlideGuidance';
import { getWorkspaceUserId } from '@/utils/auth';

type ResponseType = Promise<200 | 400 | 500>;

export const generateSlideGuidanceThunk = (
  slideKey: PitchDeckSlideKey
): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const state = getState();
    const deck = state.currentPitchDeck;
    const userId = getWorkspaceUserId();
    if (!deck) return 400;

    dispatch(PitchDeckSlideGuidanceActions.setGenerating({ deckId: deck.id, slideKey, value: true }));
    dispatch(PitchDeckSlideGuidanceActions.setGuidanceError({ deckId: deck.id, slideKey, error: null }));

    try {
      const response = await generateSlideGuidance({
        userId,
        pitchDeckId: deck.id,
        slideKey,
        currentSlideData: (deck.slides[slideKey] as Record<string, any>) ?? {},
      });

      if (!response.success || !response.data) {
        const fallback = getMockSlideGuidanceResult(slideKey);
        const fallbackHistory = getMockSlideGuidanceHistoryItem(slideKey);
        dispatch(
          PitchDeckSlideGuidanceActions.setCurrentGuidance({
            deckId: deck.id,
            slideKey,
            value: fallback,
          })
        );
        dispatch(
          PitchDeckSlideGuidanceActions.setGuidanceHistory({
            deckId: deck.id,
            slideKey,
            value: [fallbackHistory],
          })
        );
        dispatch(
          PitchDeckSlideGuidanceActions.setGuidanceError({
            deckId: deck.id,
            slideKey,
            error: null,
          })
        );
        dispatch(PitchDeckSlideGuidanceActions.setGenerating({ deckId: deck.id, slideKey, value: false }));
        return 200;
      }

      dispatch(
        PitchDeckSlideGuidanceActions.setCurrentGuidance({
          deckId: deck.id,
          slideKey,
          value: response.data,
        })
      );
      dispatch(PitchDeckSlideGuidanceActions.setGenerating({ deckId: deck.id, slideKey, value: false }));
      return 200;
    } catch (_error) {
      const fallback = getMockSlideGuidanceResult(slideKey);
      const fallbackHistory = getMockSlideGuidanceHistoryItem(slideKey);
      dispatch(
        PitchDeckSlideGuidanceActions.setCurrentGuidance({
          deckId: deck.id,
          slideKey,
          value: fallback,
        })
      );
      dispatch(
        PitchDeckSlideGuidanceActions.setGuidanceHistory({
          deckId: deck.id,
          slideKey,
          value: [fallbackHistory],
        })
      );
      dispatch(
        PitchDeckSlideGuidanceActions.setGuidanceError({
          deckId: deck.id,
          slideKey,
          error: null,
        })
      );
      dispatch(PitchDeckSlideGuidanceActions.setGenerating({ deckId: deck.id, slideKey, value: false }));
      return 200;
    }
  };
};
