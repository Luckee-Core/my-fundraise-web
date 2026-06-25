import type { AppThunk } from '../../store';
import { getAllYoutubeTranscripts } from '@/api/youtube-transcripts';
import { YoutubeTranscriptsActions } from '../../dumps/youtubeTranscripts';

type ResponseType = Promise<200 | 400 | 500>;

export const getAllYoutubeTranscriptsThunk = (): AppThunk<ResponseType> => {
  return async (dispatch): ResponseType => {
    try {
      const response = await getAllYoutubeTranscripts();
      if (!response.success || !response.data) {
        console.error('Failed to get YouTube transcripts:', response.error);
        return 400;
      }
      dispatch(YoutubeTranscriptsActions.setYoutubeTranscripts(response.data));
      return 200;
    } catch (error) {
      console.error('Error getting YouTube transcripts:', error);
      return 500;
    }
  };
};
