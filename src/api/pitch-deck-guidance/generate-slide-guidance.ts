import { API_CONFIG } from '@/config/api';
import type { PitchDeckSlideGuidanceResult, PitchDeckSlideKey } from '@/model/pitch-deck';
import type { ApiResponse } from '../types';

type GenerateSlideGuidancePayload = {
  userId: string;
  pitchDeckId: string;
  slideKey: PitchDeckSlideKey;
  currentSlideData: Record<string, any>;
  transcriptIds?: string[];
  maxItemsPerSource?: number;
};

export const generateSlideGuidance = async (
  payload: GenerateSlideGuidancePayload
): Promise<ApiResponse<PitchDeckSlideGuidanceResult>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/pitch-deck-guidance/slide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        error: result.error || result.message || 'Failed to generate guidance',
      };
    }

    return { success: true, data: result.data as PitchDeckSlideGuidanceResult };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to generate guidance',
    };
  }
};
