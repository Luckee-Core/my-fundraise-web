import { API_CONFIG } from '@/config/api';
import type {
  PitchDeckSlideGuidanceHistoryItem,
  PitchDeckSlideKey,
} from '@/model/pitch-deck';
import type { ApiResponse } from '../types';

export const getSlideGuidanceHistory = async (
  userId: string,
  pitchDeckId: string,
  slideKey: PitchDeckSlideKey,
  limit = 8
): Promise<ApiResponse<PitchDeckSlideGuidanceHistoryItem[]>> => {
  try {
    const params = new URLSearchParams({
      userId,
      pitchDeckId,
      slideKey,
      limit: String(limit),
    });
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/data/pitch-deck-guidance/slide-history?${params.toString()}`
    );

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        error: result.error || result.message || 'Failed to load guidance history',
      };
    }

    return {
      success: true,
      data: (Array.isArray(result.data) ? result.data : []) as PitchDeckSlideGuidanceHistoryItem[],
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to load guidance history',
    };
  }
};
