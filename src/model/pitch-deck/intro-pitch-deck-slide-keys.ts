/**
 * Intro investor deck slide keys — aligned with `luckee-code/pitch-deck/intro/deck-a` slide folders
 * (kebab-case in filesystem → snake_case here for API/DB). **Deck D** (`deck-d-business-plan-2026/`) uses the same
 * 12-slide order for Graphics TSX; canonical copy also lives in `slide-intros.md` there.
 */
export const INTRO_PITCH_DECK_SLIDE_KEYS = [
  'cover',
  'problem',
  'solution',
  'how_it_works',
  'market',
  'go_to_market',
  'competition',
  'business_model',
  'traction',
  'team',
  'ask',
  'back_cover',
] as const;

export type IntroPitchDeckSlideKey = (typeof INTRO_PITCH_DECK_SLIDE_KEYS)[number];
