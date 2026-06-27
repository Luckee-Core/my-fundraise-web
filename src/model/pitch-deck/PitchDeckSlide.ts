export type PitchDeckSlideTemplateKey =
  | 'cover'
  | 'problem'
  | 'solution'
  | 'market'
  | 'how_it_works'
  | 'business_model'
  | 'go_to_market'
  | 'competition'
  | 'team'
  | 'traction'
  | 'ask'
  | 'back_cover';

/** @deprecated Use PitchDeckSlideTemplateKey */
export type PitchDeckSlideKey = PitchDeckSlideTemplateKey;

export const PITCH_DECK_SLIDE_TEMPLATE_ORDER: PitchDeckSlideTemplateKey[] = [
  'cover',
  'problem',
  'solution',
  'market',
  'how_it_works',
  'business_model',
  'go_to_market',
  'competition',
  'team',
  'traction',
  'ask',
  'back_cover',
];

/** @deprecated Use PITCH_DECK_SLIDE_TEMPLATE_ORDER */
export const PITCH_DECK_SLIDE_ORDER = PITCH_DECK_SLIDE_TEMPLATE_ORDER;

export type PitchDeckSlideContentJson = {
  tsx: string;
};

export type PitchDeckSlide = {
  id: string;
  pitchDeckId: string;
  title: string;
  templateKey: PitchDeckSlideTemplateKey | null;
  contentJson: PitchDeckSlideContentJson & Record<string, unknown>;
  position: number;
  createdAt: string;
  updatedAt: string;
};

export const PITCH_DECK_SLIDE_CANVAS_WIDTH_PX = 1920;
export const PITCH_DECK_SLIDE_CANVAS_HEIGHT_PX = 1080;

export const getPitchDeckSlideTsx = (slide: PitchDeckSlide): string => {
  const tsx = slide.contentJson?.tsx;
  return typeof tsx === 'string' ? tsx : '';
};
