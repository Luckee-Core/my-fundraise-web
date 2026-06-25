import type { IntroPitchDeckSlideKey } from './intro-pitch-deck-slide-keys';

/**
 * Maps one intro pitch deck slide to an Image Graphic (optional).
 * Same `imageGraphicId` may be reused across decks or slides.
 */
export type PitchDeckIntroSlideGraphic = {
  id: string;
  pitchDeckId: string;
  slideKey: IntroPitchDeckSlideKey;
  imageGraphicId: string | null;
  createdAt: string;
  updatedAt: string;
};
