import { postPitchDeckSlideStudioMessage } from '@/api/pitch-deck-slide-studio';
import type { PitchDeckSlideStudioKey } from '@/model/pitch-deck';
import { makePitchDeckSlideStudioLedgerKey } from '@/utils/pitch-deck/make-pitch-deck-slide-studio-ledger-key';
import type { AppThunk } from '@/store';
import { MAX_SELECTED_TRANSCRIPT_DATA_POINTS_FOR_SLIDE_COACH } from '@/store/dumps/pitchDeckSlideCoachTranscriptDataPointJunctions';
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
  return async (dispatch, getState): Status => {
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
    const junctionRows = Object.values(getState().pitchDeckSlideCoachTranscriptDataPointJunctions)
      .filter((j) => j.pitchDeckId === pitchDeckId)
      .sort((a, b) => a.position - b.position);
    const transcriptDataPointIds = [...new Set(junctionRows.map((j) => j.transcriptDataPointId))].slice(
      0,
      MAX_SELECTED_TRANSCRIPT_DATA_POINTS_FOR_SLIDE_COACH,
    );
    dispatch(PitchDeckSlideStudioActions.setPostingMessage(true));
    dispatch(PitchDeckSlideStudioActions.setChatPostError(null));
    try {
      const res = await postPitchDeckSlideStudioMessage(
        userId,
        pitchDeckId,
        slideKey,
        content.trim(),
        transcriptDataPointIds.length > 0 ? transcriptDataPointIds : undefined,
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
