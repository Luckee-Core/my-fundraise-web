import type { AppThunk } from '../../store';
import type { PitchDeckSlideKey } from '@/model/pitch-deck';
import { getSlideGuidanceHistory } from '@/api';
import { PitchDeckSlideGuidanceActions } from '../../dumps';
import { getMockSlideGuidanceHistoryItem } from './getMockSlideGuidance';
import { getWorkspaceUserId } from '@/utils/auth';

type ResponseType = Promise<200 | 400 | 500>;

export const getSlideGuidanceHistoryThunk = (
  slideKey: PitchDeckSlideKey
): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    const state = getState();
    const deck = state.currentPitchDeck;
    const userId = getWorkspaceUserId();
    if (!deck) return 400;

    dispatch(
      PitchDeckSlideGuidanceActions.setLoadingHistory({
        deckId: deck.id,
        slideKey,
        value: true,
      })
    );

    try {
      const response = await getSlideGuidanceHistory(userId, deck.id, slideKey, 8);
      if (!response.success || !response.data) {
        dispatch(
          PitchDeckSlideGuidanceActions.setGuidanceHistory({
            deckId: deck.id,
            slideKey,
            value: [getMockSlideGuidanceHistoryItem(slideKey)],
          })
        );
        dispatch(
          PitchDeckSlideGuidanceActions.setGuidanceError({
            deckId: deck.id,
            slideKey,
            error: null,
          })
        );
        dispatch(
          PitchDeckSlideGuidanceActions.setLoadingHistory({
            deckId: deck.id,
            slideKey,
            value: false,
          })
        );
        return 200;
      }

      dispatch(
        PitchDeckSlideGuidanceActions.setGuidanceHistory({
          deckId: deck.id,
          slideKey,
          value: response.data,
        })
      );
      dispatch(
        PitchDeckSlideGuidanceActions.setLoadingHistory({
          deckId: deck.id,
          slideKey,
          value: false,
        })
      );
      return 200;
    } catch (_error) {
      dispatch(
        PitchDeckSlideGuidanceActions.setGuidanceHistory({
          deckId: deck.id,
          slideKey,
          value: [getMockSlideGuidanceHistoryItem(slideKey)],
        })
      );
      dispatch(
        PitchDeckSlideGuidanceActions.setGuidanceError({
          deckId: deck.id,
          slideKey,
          error: null,
        })
      );
      dispatch(
        PitchDeckSlideGuidanceActions.setLoadingHistory({
          deckId: deck.id,
          slideKey,
          value: false,
        })
      );
      return 200;
    }
  };
};
