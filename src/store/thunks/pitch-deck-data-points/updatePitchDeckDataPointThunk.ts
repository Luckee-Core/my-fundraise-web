import type { AppThunk } from '../../store';
import { updatePitchDeckDataPoint, type UpdatePitchDeckDataPointPayload } from '@/api/pitch-deck-data-points';
import { PitchDeckDataPointsActions } from '../../dumps/pitchDeckDataPoints';

type ResponseType = Promise<200 | 400 | 500>;

export const updatePitchDeckDataPointThunk = (
  id: string,
  payload: UpdatePitchDeckDataPointPayload,
): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    try {
      const response = await updatePitchDeckDataPoint(id, payload);
      if (!response.success || !response.data) {
        console.error('Failed to update pitch deck data point:', response.error);
        return 400;
      }
      dispatch(PitchDeckDataPointsActions.upsertPitchDeckDataPoint(response.data));
      return 200;
    } catch (error) {
      console.error('Error updating pitch deck data point:', error);
      return 500;
    }
  };
};
