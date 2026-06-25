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

/**
 * GET `/api/data/pitch-deck-intro-slide-graphics?pitchDeckId=…`
 */
export const getPitchDeckIntroSlideGraphics = async (
  pitchDeckId: string,
): Promise<ApiResponse<PitchDeckIntroSlideGraphic[]>> => {
  try {
    const qs = new URLSearchParams({ pitchDeckId });
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/data/pitch-deck-intro-slide-graphics?${qs.toString()}`,
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to get pitch deck intro slide graphics' };
    }
    const rows = Array.isArray(payload?.data) ? (payload.data as PitchDeckIntroSlideGraphicApiRow[]) : [];
    return { success: true, data: rows.map(toPitchDeckIntroSlideGraphic) };
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get pitch deck intro slide graphics',
    };
  }
};
