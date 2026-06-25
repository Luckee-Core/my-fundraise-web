import type { PitchDeckSlideStudioKey } from '@/model/pitch-deck';

/**
 * Redux / API ledger key: one chat thread per deck + studio slide.
 */
export const makePitchDeckSlideStudioLedgerKey = (
  pitchDeckId: string,
  slideKey: PitchDeckSlideStudioKey,
): string => `${pitchDeckId}:${slideKey}`;
