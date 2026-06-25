import type { AppThunk } from '../../store';
import { getAllPitchDecks } from '@/api';
import { PitchDecksActions } from '../../dumps/pitchDecks';

type ResponseType = Promise<200 | 500>;

/**
 * Placeholder thunk for future API integration.
 * Decks are currently managed in Redux during this implementation phase.
 */
export const getAllPitchDecksThunk = (): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    const response = await getAllPitchDecks();
    if (!response.success || !response.data) {
      return 500;
    }

    dispatch(PitchDecksActions.setPitchDecks(response.data));
    return 200;
  };
};
