import type { AppThunk } from '../../store';
import { deletePitchDeckDataPoint } from '@/api/pitch-deck-data-points';
import { PitchDeckDataPointsActions } from '../../dumps/pitchDeckDataPoints';

type ResponseType = Promise<200 | 400 | 500>;

export const deletePitchDeckDataPointThunk = (
  dataPointId: string
): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    try {
      const response = await deletePitchDeckDataPoint(dataPointId);
      if (!response.success) {
        console.error('Failed to delete pitch deck data point:', response.error);
        return 400;
      }
      dispatch(PitchDeckDataPointsActions.removePitchDeckDataPoint(dataPointId));
      return 200;
    } catch (error) {
      console.error('Error deleting pitch deck data point:', error);
      return 500;
    }
  };
};
