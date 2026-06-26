import { postPitchDeckSlideStudioMessage } from '@/api/pitch-deck-slide-studio';
import type { PitchDeckSlideStudioKey } from '@/model/pitch-deck';
import { makePitchDeckSlideStudioLedgerKey } from '@/utils/pitch-deck/make-pitch-deck-slide-studio-ledger-key';
import type { AppThunk } from '@/store';
import { PitchDeckSlideStudioActions } from '../../dumps/pitchDeckSlideStudio';
import { getWorkspaceUserId } from '@/utils/auth';

type Status = Promise<200 | 400 | 500>;

/**
 * Sends a user message to the pitch slide coach; appends returned turn to Redux.
 */
export const sendPitchDeckSlideStudioMessageThunk = (
  pitchDeckId: string,
  slideKey: PitchDeckSlideStudioKey,
  content: string,
): AppThunk<Status> => {
  return async (dispatch): Status => {
    const userId = getWorkspaceUserId();
    if (!pitchDeckId || !slideKey || !content.trim()) {
      dispatch(
        PitchDeckSlideStudioActions.setChatPostError('Missing deck, slide, or message.'),
      );
      return 400;
    }
    if (!userId) {
      dispatch(
        PitchDeckSlideStudioActions.setChatPostError(
          'You need to be signed in to message the slide coach. Refresh the page or sign in again.',
        ),
      );
      return 400;
    }
    const ledgerKey = makePitchDeckSlideStudioLedgerKey(pitchDeckId, slideKey);
    dispatch(PitchDeckSlideStudioActions.setPostingMessage(true));
    dispatch(PitchDeckSlideStudioActions.setChatPostError(null));
    try {
      const res = await postPitchDeckSlideStudioMessage(
        userId,
        pitchDeckId,
        slideKey,
        content.trim(),
      );
      if (!res.success) {
        dispatch(PitchDeckSlideStudioActions.setChatPostError(res.error));
        return 500;
      }
      dispatch(PitchDeckSlideStudioActions.appendTurn({ ledgerKey, turn: res.turn }));
      return 200;
    } catch (e) {
      dispatch(
        PitchDeckSlideStudioActions.setChatPostError(
          e instanceof Error ? e.message : 'Failed to send message',
        ),
      );
      return 500;
    } finally {
      dispatch(PitchDeckSlideStudioActions.setPostingMessage(false));
    }
  };
};
