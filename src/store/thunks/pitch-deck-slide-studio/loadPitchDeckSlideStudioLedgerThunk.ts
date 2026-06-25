import { getPitchDeckSlideStudioLedger } from '@/api/pitch-deck-slide-studio';
import type { PitchDeckSlideStudioKey } from '@/model/pitch-deck';
import { makePitchDeckSlideStudioLedgerKey } from '@/utils/pitch-deck/make-pitch-deck-slide-studio-ledger-key';
import type { AppThunk } from '@/store';
import { PitchDeckSlideStudioActions } from '../../dumps/pitchDeckSlideStudio';

type Status = Promise<200 | 400 | 500>;

/**
 * Loads coach chat ledger for one pitch deck slide (studio thread).
 */
export const loadPitchDeckSlideStudioLedgerThunk = (
  pitchDeckId: string,
  slideKey: PitchDeckSlideStudioKey,
): AppThunk<Status> => {
  return async (dispatch): Status => {
    if (!pitchDeckId || !slideKey) {
      return 400;
    }
    const ledgerKey = makePitchDeckSlideStudioLedgerKey(pitchDeckId, slideKey);
    dispatch(PitchDeckSlideStudioActions.setLoadingLedger(true));
    dispatch(PitchDeckSlideStudioActions.setChatPostError(null));
    try {
      const res = await getPitchDeckSlideStudioLedger(pitchDeckId, slideKey, 50);
      if (!res.success) {
        dispatch(PitchDeckSlideStudioActions.setChatPostError(res.error));
        return 500;
      }
      dispatch(PitchDeckSlideStudioActions.setLedger({ ledgerKey, turns: res.turns }));
      return 200;
    } catch (e) {
      dispatch(
        PitchDeckSlideStudioActions.setChatPostError(
          e instanceof Error ? e.message : 'Failed to load ledger',
        ),
      );
      return 500;
    } finally {
      dispatch(PitchDeckSlideStudioActions.setLoadingLedger(false));
    }
  };
};
