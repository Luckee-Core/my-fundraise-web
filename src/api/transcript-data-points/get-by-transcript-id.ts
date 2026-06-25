import { API_CONFIG } from '@/config/api';
import type { TranscriptDataPoint } from '@/model';
import type { ApiResponse } from '../types';

export const getTranscriptDataPointsByTranscriptId = async (
  transcriptId: string
): Promise<ApiResponse<TranscriptDataPoint[]>> => {
  try {
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/data/transcript-data-points/transcript/${transcriptId}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      }
    );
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
