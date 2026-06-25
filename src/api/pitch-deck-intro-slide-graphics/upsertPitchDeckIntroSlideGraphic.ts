import { API_CONFIG } from '@/config/api';
import type { IntroPitchDeckSlideKey, PitchDeckIntroSlideGraphic } from '@/model/pitch-deck';
import type { ApiResponse } from '../types';

/** Express maps DB rows to camelCase before `res.json`. */
type PitchDeckIntroSlideGraphicApiRow = {
  id: string;
  pitchDeckId: string;
  slideKey: string;
  imageGraphicId: string | null;
  createdAt: string;
  updatedAt: string;
};

const toPitchDeckIntroSlideGraphic = (row: PitchDeckIntroSlideGraphicApiRow): PitchDeckIntroSlideGraphic => ({
  id: row.id,
  pitchDeckId: row.pitchDeckId,
  slideKey: row.slideKey as IntroPitchDeckSlideKey,
  imageGraphicId: row.imageGraphicId,
  createdAt: row.createdAt,
  updatedAt: row.updatedAt,
});

export type UpsertPitchDeckIntroSlideGraphicPayload = {
  pitchDeckId: string;
  slideKey: IntroPitchDeckSlideKey;
  imageGraphicId: string | null;
};

/**
 * POST `/api/data/pitch-deck-intro-slide-graphics` — upsert by `(pitchDeckId, slideKey)`.
 */
export const upsertPitchDeckIntroSlideGraphic = async (
  payload: UpsertPitchDeckIntroSlideGraphicPayload,
): Promise<ApiResponse<PitchDeckIntroSlideGraphic>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/pitch-deck-intro-slide-graphics`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pitchDeckId: payload.pitchDeckId,
        slideKey: payload.slideKey,
        imageGraphicId: payload.imageGraphicId,
      }),
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok || !body?.data) {
      return {
        success: false,
        error: body?.error || body?.message || `HTTP ${response.status}`,
      };
    }
    return { success: true, data: toPitchDeckIntroSlideGraphic(body.data as PitchDeckIntroSlideGraphicApiRow) };
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to save pitch deck intro slide graphic',
    };
  }
};
