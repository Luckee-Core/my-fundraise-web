import type { AppThunk } from '../../store';
import { selectPitchDeckThunk } from './selectPitchDeckThunk';

type ResponseType = Promise<200 | 400 | 500>;

/** Loads a pitch deck into currentPitchDeck for the detail/studio page. */
export const openPitchDeckDetailThunk = (deckId: string): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    return dispatch(selectPitchDeckThunk(deckId));
  };
};
