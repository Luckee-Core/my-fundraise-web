import { API_CONFIG } from '@/config/api';
import type { BlogStudioLedgerTurn } from '@/model/pitch-deck';
import type { PitchDeckSlideStudioKey } from '@/model/pitch-deck';

export type GetPitchDeckSlideStudioLedgerResult =
  | { success: true; turns: BlogStudioLedgerTurn[] }
  | { success: false; error: string };

/**
 * GET mentorai-server /api/pitch-deck-slide-studio/decks/:pitchDeckId/slides/:slideKey/ledger
 */
export const getPitchDeckSlideStudioLedger = async (
  pitchDeckId: string,
  slideKey: PitchDeckSlideStudioKey,
  limit?: number,
): Promise<GetPitchDeckSlideStudioLedgerResult> => {
  try {
    const params = new URLSearchParams();
    if (limit != null && limit > 0) {
      params.set('limit', String(limit));
    }
    const qs = params.toString();
    const base = `${API_CONFIG.SERVER_URL}/api/pitch-deck-slide-studio/decks/${encodeURIComponent(pitchDeckId)}/slides/${encodeURIComponent(slideKey)}/ledger`;
    const url = qs ? `${base}?${qs}` : base;
    const response = await fetch(url, { method: 'GET' });
    const data = (await response.json()) as {
      success?: boolean;
      turns?: BlogStudioLedgerTurn[];
      error?: string;
    };
    if (!response.ok || !data.success || !Array.isArray(data.turns)) {
      return {
        success: false,
        error: data.error ?? `HTTP ${response.status}`,
      };
    }
    return { success: true, turns: data.turns };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : 'Failed to load ledger',
    };
  }
};
