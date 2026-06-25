import { API_CONFIG } from '@/config/api';
import type { YoutubeTranscript } from '@/model';
import type { ApiResponse } from '../types';

export const getAllYoutubeTranscripts = async (): Promise<ApiResponse<YoutubeTranscript[]>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/youtube-transcripts`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        error: result.error || result.message || `HTTP ${response.status}`,
      };
    }
    const data = result.data ?? result;
    return {
      success: true,
      data: Array.isArray(data) ? data : [],
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
};
