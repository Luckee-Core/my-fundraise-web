import type { PitchDeckSlideContent } from './PitchDeckSlide';

export type PitchDeckType = 'intro_screener' | 'investor_deep_dive';

export type PitchDeckStatus = 'draft' | 'sent' | 'archived';

export type PitchDeck = {
  id: string;
  name: string;
  deckType: PitchDeckType;
  versionNumber: number;
  status: PitchDeckStatus;
  parentDeckId: string | null;
  createdByUserId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CurrentPitchDeck = PitchDeck & {
  slides: PitchDeckSlideContent;
};
