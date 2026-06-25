/** Slides with a dedicated Pitch Deck Studio chat ledger (server + UI). */
export type PitchDeckSlideStudioKey = 'cover' | 'problem' | 'solution' | 'market' | 'ask';

export const PITCH_DECK_SLIDE_STUDIO_KEYS: PitchDeckSlideStudioKey[] = [
  'cover',
  'problem',
  'solution',
  'market',
  'ask',
];

export type PitchDeckSlideKey =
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

export type CoverSlideData = {
  companyName: string;
  tagline: string;
  purposeStatement: string;
  contact: string;
};

export type ProblemSlideData = {
  summaryHeadline: string;
  whoHasProblem: string;
  whyProblemExists: string;
  severityCost: string;
  optionalBullets: string;
};

export type SolutionSlideData = {
  summaryHeadline: string;
  formFactor: string;
  differentiator: string;
  finalResult: string;
  optionalBullets: string;
};

export type AskSlideData = {
  amount: string;
  inflectionPoint: string;
  timeFrame: string;
  useOfFunds: string;
};

export type PitchDeckSlideContent = {
  cover: CoverSlideData;
  problem: ProblemSlideData;
  solution: SolutionSlideData;
  market: Record<string, string>;
  how_it_works: Record<string, string>;
  business_model: Record<string, string>;
  go_to_market: Record<string, string>;
  competition: Record<string, string>;
  team: Record<string, string>;
  traction: Record<string, string>;
  ask: AskSlideData;
  back_cover: Record<string, string>;
};

export type PitchDeckSlide = {
  id: string;
  pitchDeckId: string;
  slideKey: PitchDeckSlideKey;
  contentJson: Record<string, any>;
  position: number;
  createdAt: string;
  updatedAt: string;
};

export const PITCH_DECK_SLIDE_ORDER: PitchDeckSlideKey[] = [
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

export const createDefaultPitchDeckSlideContent = (): PitchDeckSlideContent => ({
  cover: {
    companyName: '',
    tagline: '',
    purposeStatement: '',
    contact: '',
  },
  problem: {
    summaryHeadline: '',
    whoHasProblem: '',
    whyProblemExists: '',
    severityCost: '',
    optionalBullets: '',
  },
  solution: {
    summaryHeadline: '',
    formFactor: '',
    differentiator: '',
    finalResult: '',
    optionalBullets: '',
  },
  market: {},
  how_it_works: {},
  business_model: {},
  go_to_market: {},
  competition: {},
  team: {},
  traction: {},
  ask: {
    amount: '',
    inflectionPoint: '',
    timeFrame: '',
    useOfFunds: '',
  },
  back_cover: {},
});
