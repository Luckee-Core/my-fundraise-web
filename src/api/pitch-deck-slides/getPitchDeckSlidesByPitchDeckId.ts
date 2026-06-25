import { API_CONFIG } from '@/config/api';
import type { PitchDeckSlide, PitchDeckSlideKey } from '@/model/pitch-deck';
import type { ApiResponse } from '../types';

type PitchDeckSlideApiRow = {
  id: string;
  pitch_deck_id: string;
  slide_key: string;
  content_json: Record<string, any>;
  position: number;
  created_at: string;
  updated_at: string;
};

const toPitchDeckSlide = (row: PitchDeckSlideApiRow): PitchDeckSlide => ({
  id: row.id,
  pitchDeckId: row.pitch_deck_id,
  slideKey: row.slide_key as PitchDeckSlideKey,
  contentJson: row.content_json ?? {},
  position: row.position,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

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
