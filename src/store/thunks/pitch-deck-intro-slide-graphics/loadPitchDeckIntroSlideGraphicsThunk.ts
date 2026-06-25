import type { AppThunk } from '@/store';
import { getPitchDeckIntroSlideGraphics } from '@/api';
import { PitchDeckIntroSlideGraphicJunctionsActions } from '../../dumps/pitchDeckIntroSlideGraphicJunctions';

type ResponseType = Promise<200 | 500>;

/**
 * Loads intro pitch deck → image graphic assignments for one deck into the dump.
 */
export const loadPitchDeckIntroSlideGraphicsThunk = (pitchDeckId: string): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    const res = await getPitchDeckIntroSlideGraphics(pitchDeckId);
    if (!res.success || !res.data) {
      return 500;
    }
    dispatch(
      PitchDeckIntroSlideGraphicJunctionsActions.setJunctionsForPitchDeck({
        pitchDeckId,
        rows: res.data,
      }),
    );
    return 200;
  };
};
