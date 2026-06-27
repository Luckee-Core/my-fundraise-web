import { API_CONFIG } from '@/config/api';
import type { PitchDeckSlide } from '@/model/pitch-deck';
import type { ApiResponse } from '../types';
import { toPitchDeckSlide, type PitchDeckSlideApiRow } from './map-pitch-deck-slide-row';

export const getPitchDeckSlidesByPitchDeckId = async (
  pitchDeckId: string
): Promise<ApiResponse<PitchDeckSlide[]>> => {
  try {
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/data/pitch-deck-slides?pitchDeckId=${encodeURIComponent(pitchDeckId)}`
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to get pitch deck slides' };
    }

    const rows = Array.isArray(payload?.data) ? (payload.data as PitchDeckSlideApiRow[]) : [];
    return { success: true, data: rows.map(toPitchDeckSlide) };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to get pitch deck slides' };
  }
};
