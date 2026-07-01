import type { ComponentType } from 'react';
import PitchDeckIntroDeckEOnPremAsk from '@/luckee-code/pitch-deck/intro/deck-e-on-prem-install/ask';
import PitchDeckIntroDeckEOnPremBusinessModel from '@/luckee-code/pitch-deck/intro/deck-e-on-prem-install/business-model';
import PitchDeckIntroDeckEOnPremCompetition from '@/luckee-code/pitch-deck/intro/deck-e-on-prem-install/competition';
import PitchDeckIntroDeckEOnPremContact from '@/luckee-code/pitch-deck/intro/deck-e-on-prem-install/contact';
import PitchDeckIntroDeckEOnPremCover from '@/luckee-code/pitch-deck/intro/deck-e-on-prem-install/cover';
import PitchDeckIntroDeckEOnPremGoToMarket from '@/luckee-code/pitch-deck/intro/deck-e-on-prem-install/go-to-market';
import PitchDeckIntroDeckEOnPremMarket from '@/luckee-code/pitch-deck/intro/deck-e-on-prem-install/market';
import PitchDeckIntroDeckEOnPremOpportunity from '@/luckee-code/pitch-deck/intro/deck-e-on-prem-install/problem';
import PitchDeckIntroDeckEOnPremSolution from '@/luckee-code/pitch-deck/intro/deck-e-on-prem-install/solution';

export type DeckELiveReviewSlide = {
  id: string;
  label: string;
  Component: ComponentType;
};

export const DECK_E_LIVE_REVIEW_SLIDES: DeckELiveReviewSlide[] = [
  { id: 'cover', label: 'Cover', Component: PitchDeckIntroDeckEOnPremCover },
  { id: 'problem', label: 'Opportunity', Component: PitchDeckIntroDeckEOnPremOpportunity },
  { id: 'solution', label: 'Solution', Component: PitchDeckIntroDeckEOnPremSolution },
  { id: 'market', label: 'Market', Component: PitchDeckIntroDeckEOnPremMarket },
  { id: 'business-model', label: 'Business model', Component: PitchDeckIntroDeckEOnPremBusinessModel },
  { id: 'go-to-market', label: 'Go to market', Component: PitchDeckIntroDeckEOnPremGoToMarket },
  { id: 'competition', label: 'Competition', Component: PitchDeckIntroDeckEOnPremCompetition },
  { id: 'ask', label: 'Ask', Component: PitchDeckIntroDeckEOnPremAsk },
  { id: 'contact', label: 'Contact', Component: PitchDeckIntroDeckEOnPremContact },
];

export const DECK_E_SLIDE_CANVAS_WIDTH_PX = 1920;
export const DECK_E_SLIDE_CANVAS_HEIGHT_PX = 1080;
