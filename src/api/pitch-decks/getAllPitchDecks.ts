import { API_CONFIG } from '@/config/api';
import type { PitchDeck } from '@/model/pitch-deck';
import type { ApiResponse } from '../types';

type PitchDeckApiRow = {
  id: string;
  name: string;
  deck_type: 'intro_screener' | 'investor_deep_dive';
  version_number: number;
  status: 'draft' | 'sent' | 'archived';
  parent_deck_id: string | null;
  created_by_user_id: string | null;
  created_at: string;
  updated_at: string;
};

const toPitchDeck = (row: PitchDeckApiRow): PitchDeck => ({
  id: row.id,
  name: row.name,
  deckType: row.deck_type,
  versionNumber: row.version_number,
  status: row.status,
  parentDeckId: row.parent_deck_id,
  createdByUserId: row.created_by_user_id,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export const getAllPitchDecks = async (): Promise<ApiResponse<PitchDeck[]>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/pitch-decks`);
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to get pitch decks' };
    }

    const rows = Array.isArray(payload?.data) ? (payload.data as PitchDeckApiRow[]) : [];
    return { success: true, data: rows.map(toPitchDeck) };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to get pitch decks' };
  }
};
