import { API_CONFIG } from '@/config/api';
import type { BlogStudioLedgerTurn } from '@/model/pitch-deck';
import type { PitchDeckSlideStudioKey } from '@/model/pitch-deck';

export type PostPitchDeckSlideStudioMessageResult =
  | { success: true; turn: BlogStudioLedgerTurn }
  | { success: false; error: string };

/**
 * POST mentorai-server /api/pitch-deck-slide-studio/decks/:pitchDeckId/slides/:slideKey/messages
 */
export const postPitchDeckSlideStudioMessage = async (
  userId: string,
  pitchDeckId: string,
  slideKey: PitchDeckSlideStudioKey,
  content: string,
  transcriptDataPointIds?: string[],
): Promise<PostPitchDeckSlideStudioMessageResult> => {
  try {
    const body: { userId: string; content: string; transcriptDataPointIds?: string[] } = {
      userId,
      content,
    };
    if (transcriptDataPointIds && transcriptDataPointIds.length > 0) {
      body.transcriptDataPointIds = transcriptDataPointIds;
    }
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/pitch-deck-slide-studio/decks/${encodeURIComponent(pitchDeckId)}/slides/${encodeURIComponent(slideKey)}/messages`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      },
    );
    const data = (await response.json()) as {
      success?: boolean;
      turn?: BlogStudioLedgerTurn;
      error?: string;
    };
    if (!response.ok || !data.success || !data.turn) {
      return {
        success: false,
        error: data.error ?? `HTTP ${response.status}`,
      };
    }
    return { success: true, turn: data.turn };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : 'Failed to send message',
    };
  }
};
