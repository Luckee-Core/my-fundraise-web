import { API_CONFIG } from '@/config/api';
import type { PitchDeckDataPoint } from '@/model/pitch-deck';
import type { PitchDeckDataPointSeverity } from '@/model/pitch-deck-data-point';
import type { ApiResponse } from '../types';

export type UpdatePitchDeckDataPointPayload = {
  content?: string;
  recommendation?: string;
  tags?: string[];
  sourceContext?: string;
  feedbackType?: string;
  severity?: PitchDeckDataPointSeverity;
};

export const updatePitchDeckDataPoint = async (
  id: string,
  payload: UpdatePitchDeckDataPointPayload,
): Promise<ApiResponse<PitchDeckDataPoint>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/pitch-deck-data-points/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        error: result.error || result.message || `HTTP ${response.status}`,
      };
    }
    const data = result.data as PitchDeckDataPoint | undefined;
    if (!data) {
      return { success: false, error: 'Missing data in response' };
    }
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
};
