import { API_CONFIG } from '@/config/api';
import type { ApiResponse } from '../types';

type ReorderPitchDeckSlidesPayload = {
  pitchDeckId: string;
  slideIds: string[];
};

export const reorderPitchDeckSlides = async (
  payload: ReorderPitchDeckSlidesPayload
): Promise<ApiResponse<true>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/pitch-deck-slides/reorder`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: data?.error || 'Failed to reorder pitch deck slides' };
    }
    return { success: true, data: true };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to reorder pitch deck slides' };
  }
};
