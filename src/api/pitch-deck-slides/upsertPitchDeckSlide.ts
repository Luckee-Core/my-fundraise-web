import { API_CONFIG } from '@/config/api';
import type { PitchDeckSlideKey } from '@/model/pitch-deck';
import type { ApiResponse } from '../types';

type UpsertPitchDeckSlidePayload = {
  pitchDeckId: string;
  slideKey: PitchDeckSlideKey;
  contentJson: Record<string, any>;
  position: number;
};

export const upsertPitchDeckSlide = async (
  payload: UpsertPitchDeckSlidePayload
): Promise<ApiResponse<true>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/pitch-deck-slides`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: data?.error || 'Failed to save pitch deck slide' };
    }

    return { success: true, data: true };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to save pitch deck slide' };
  }
};
