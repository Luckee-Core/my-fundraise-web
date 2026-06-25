import type { AppThunk } from '../../store';
import type { CurrentPitchDeck } from '@/model/pitch-deck';
import { PitchDecksActions } from '../../dumps/pitchDecks';
import { CurrentPitchDeckActions } from '../../current/currentPitchDeck';
import { createPitchDeckVersion } from '@/api';

type ResponseType = Promise<200 | 400 | 500>;

export const createPitchDeckVersionThunk = (): AppThunk<ResponseType> => {
  return async (dispatch, getState): ResponseType => {
    try {
      const currentDeck = getState().currentPitchDeck;
      if (!currentDeck) return 400;

      const response = await createPitchDeckVersion(currentDeck.id);
      if (!response.success || !response.data) {
        return 500;
      }
      const nextDeck = response.data;

      const nextCurrent: CurrentPitchDeck = {
        ...nextDeck,
        slides: JSON.parse(JSON.stringify(currentDeck.slides)),
      };

      dispatch(PitchDecksActions.upsertPitchDeck(nextDeck));
      dispatch(CurrentPitchDeckActions.setCurrentPitchDeck(nextCurrent));
      return 200;
    } catch (error) {
      console.error('❌ createPitchDeckVersionThunk error:', error);
      return 500;
    }
  };
};
