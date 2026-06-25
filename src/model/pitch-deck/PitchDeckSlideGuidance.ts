import type { PitchDeckSlideKey } from './PitchDeckSlide';

export type PitchDeckGuidanceEvidence = {
  sourceType: 'transcript_data_point' | 'pitch_deck_feedback' | 'business_fact';
  sourceId: string;
  content: string;
  tags: string[];
  sourceContext?: string;
  feedbackType?: string;
  severity?: string;
  confidenceScore?: number;
};

export type PitchDeckSlideGuidanceResult = {
  exchangeId: string;
  slideKey: PitchDeckSlideKey;
  selectedEvidence: PitchDeckGuidanceEvidence[];
  draftGuidance: string;
  copyBlocks: string[];
};

export type PitchDeckSlideGuidanceHistoryItem = {
  exchangeId: string;
  slideKey: PitchDeckSlideKey;
  requestId: string;
  responseId: string;
  createdAt: string;
  model: string;
  status: 'success' | 'error';
  guidance: {
    draftGuidance?: string;
    copyBlocks?: string[];
  };
  selectedEvidence: PitchDeckGuidanceEvidence[];
  errorMessage: string | null;
};
