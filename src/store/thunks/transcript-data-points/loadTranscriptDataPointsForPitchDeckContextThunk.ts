import { getTranscriptDataPointsByTranscriptId } from '@/api/transcript-data-points';
import type { AppThunk } from '../../store';
import { TranscriptDataPointsActions } from '../../dumps/transcriptDataPoints';
import { getAllYoutubeTranscriptsThunk } from '../youtube-transcripts/getAllYoutubeTranscriptsThunk';

const TRANSCRIPT_DATA_POINTS_FETCH_CONCURRENCY = 6;

type Status = Promise<200 | 400 | 500>;

/**
 * Loads all YouTube transcripts for the workspace, then fetches and merges transcript
 * data points for each transcript into `transcriptDataPoints` (Pitch Deck context panel).
 */
export const loadTranscriptDataPointsForPitchDeckContextThunk = (): AppThunk<Status> => {
  return async (dispatch, getState): Status => {
    const transcriptsStatus = await dispatch(getAllYoutubeTranscriptsThunk());
    if (transcriptsStatus !== 200) {
      return transcriptsStatus;
    }
    const transcriptIds = Object.keys(getState().youtubeTranscripts);
    if (transcriptIds.length === 0) {
      return 200;
    }
    for (let i = 0; i < transcriptIds.length; i += TRANSCRIPT_DATA_POINTS_FETCH_CONCURRENCY) {
      const batch = transcriptIds.slice(i, i + TRANSCRIPT_DATA_POINTS_FETCH_CONCURRENCY);
      const results = await Promise.all(
        batch.map((transcriptId) => getTranscriptDataPointsByTranscriptId(transcriptId)),
      );
      for (const response of results) {
        if (response.success && response.data && response.data.length > 0) {
          dispatch(TranscriptDataPointsActions.mergeTranscriptDataPoints(response.data));
        }
      }
    }
    return 200;
  };
};
