import { API_CONFIG } from '@/config/api';
import type { PitchDeckSlide, PitchDeckSlideTemplateKey } from '@/model/pitch-deck';
import type { ApiResponse } from '../types';
import { toPitchDeckSlide, type PitchDeckSlideApiRow } from './map-pitch-deck-slide-row';

type CreatePitchDeckSlidePayload = {
  pitchDeckId: string;
  title: string;
  templateKey?: PitchDeckSlideTemplateKey | null;
  contentJson: Record<string, unknown>;
  position: number;
};

export const createPitchDeckSlide = async (
  payload: CreatePitchDeckSlidePayload
): Promise<ApiResponse<PitchDeckSlide>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/pitch-deck-slides`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: data?.error || 'Failed to create pitch deck slide' };
    }
    return { success: true, data: toPitchDeckSlide(data.data as PitchDeckSlideApiRow) };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to create pitch deck slide' };
  }
};
