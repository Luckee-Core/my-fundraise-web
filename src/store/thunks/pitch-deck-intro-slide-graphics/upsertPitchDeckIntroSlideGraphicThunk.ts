import type { AppThunk } from '@/store';
import { upsertPitchDeckIntroSlideGraphic } from '@/api';
import type { IntroPitchDeckSlideKey } from '@/model/pitch-deck';
import { PitchDeckIntroSlideGraphicJunctionsActions } from '../../dumps/pitchDeckIntroSlideGraphicJunctions';

type ResponseType = Promise<200 | 400 | 500>;

type Payload = {
  pitchDeckId: string;
  slideKey: IntroPitchDeckSlideKey;
  imageGraphicId: string | null;
};

/**
 * Saves which Image Graphic is used for a single intro slide on a deck.
 */
export const upsertPitchDeckIntroSlideGraphicThunk = (payload: Payload): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    const res = await upsertPitchDeckIntroSlideGraphic({
      pitchDeckId: payload.pitchDeckId,
      slideKey: payload.slideKey,
      imageGraphicId: payload.imageGraphicId,
    });
    if (!res.success || !res.data) {
      return 500;
    }
    dispatch(PitchDeckIntroSlideGraphicJunctionsActions.upsertJunction(res.data));
    return 200;
  };
};
