'use client';

import { CoverSlideForm } from './forms/cover';
import { ProblemSlideForm } from './forms/problem';
import { SolutionSlideForm } from './forms/solution';
import { AskSlideForm } from './forms/ask';
import { MarketSlideForm } from './forms/market';
import {
  AskSlidePreview,
  CoverSlidePreview,
  MarketSlidePreview,
  ProblemSlidePreview,
  SolutionSlidePreview,
} from './previews';
import type { PitchDeckSlideStudioSection } from './slide-shell';

export const PITCH_DECK_STUDIO_SECTIONS: PitchDeckSlideStudioSection[] = [
  {
    id: 'cover',
    slideKey: 'cover',
    title: 'Cover',
    description: 'Company and positioning summary.',
    form: <CoverSlideForm />,
    preview: <CoverSlidePreview />,
  },
  {
    id: 'problem',
    slideKey: 'problem',
    title: 'Problem',
    description: 'Size, scope, and severity in a stark statement.',
    form: <ProblemSlideForm />,
    preview: <ProblemSlidePreview />,
  },
  {
    id: 'solution',
    slideKey: 'solution',
    title: 'Solution',
    description: 'Direct inversion of problem points.',
    form: <SolutionSlideForm />,
    preview: <SolutionSlidePreview />,
  },
  {
    id: 'market',
    slideKey: 'market',
    title: 'Market',
    description: 'TAM, SAM, SOM with short assumptions.',
    form: <MarketSlideForm />,
    preview: <MarketSlidePreview />,
  },
  {
    id: 'ask',
    slideKey: 'ask',
    title: 'Ask',
    description: 'Raise amount, inflection point, time frame, and use of funds.',
    form: <AskSlideForm />,
    preview: <AskSlidePreview />,
  },
];
