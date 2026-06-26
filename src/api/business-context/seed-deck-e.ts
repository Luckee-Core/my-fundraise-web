import { API_CONFIG } from '@/config/api';
import type { ApiResponse } from '../types';

export type SeedDeckEResult = {
  businessContext: { sectionsCreated: number; factsUpserted: number };
  pitchDeck?: { pitchDeckId: string; slidesUpserted: number };
};

export const seedDeckEBusinessContext = async (
  userId: string,
  includePitchDeck = false,
): Promise<ApiResponse<SeedDeckEResult>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/business-context/seed-deck-e`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, includePitchDeck }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to seed Deck E' };
    }
    return { success: true, data: payload.data as SeedDeckEResult };
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to seed Deck E',
    };
  }
};
