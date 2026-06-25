import type { AppThunk } from '../../store';
import { getPitchDeckDataPointsByTranscriptId } from '@/api/pitch-deck-data-points';
import { PitchDeckDataPointsActions } from '../../dumps/pitchDeckDataPoints';

type ResponseType = Promise<200 | 400 | 500>;

export const getPitchDeckDataPointsByTranscriptIdThunk = (
  transcriptId: string
): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    try {
      const response = await getPitchDeckDataPointsByTranscriptId(transcriptId);
      if (!response.success || !response.data) {
        console.error('Failed to get pitch deck data points:', response.error);
        return 400;
      }
      dispatch(PitchDeckDataPointsActions.setPitchDeckDataPoints(response.data));
      return 200;
    } catch (error) {
      console.error('Error getting pitch deck data points:', error);
      return 500;
    }
  };
};
