import type { AppThunk } from '../../store';
import {
  type PitchDeckSlideKey,
  PITCH_DECK_SLIDE_ORDER,
} from '@/model/pitch-deck';
import { upsertPitchDeckSlide } from '@/api';

type ResponseType = Promise<200 | 400 | 500>;

export const syncCurrentPitchDeckSlidesThunk = (): AppThunk<ResponseType> => {
  return async (_dispatch, getState): ResponseType => {
    const currentPitchDeck = getState().currentPitchDeck;
    if (!currentPitchDeck) return 400;

    const results = await Promise.all(
      PITCH_DECK_SLIDE_ORDER.map((slideKey, position) =>
        upsertPitchDeckSlide({
          pitchDeckId: currentPitchDeck.id,
          slideKey: slideKey as PitchDeckSlideKey,
          contentJson: (currentPitchDeck.slides[slideKey] as Record<string, any>) ?? {},
          position,
        })
      )
    );

    const hasFailure = results.some((result) => !result.success);
    if (hasFailure) return 500;
    return 200;
  };
};
