import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  PitchDeckSlideGuidanceHistoryItem,
  PitchDeckSlideGuidanceResult,
  PitchDeckSlideKey,
} from '@/model/pitch-deck';

type GuidanceEntry = {
  deckId: string;
  slideKey: PitchDeckSlideKey;
  current: PitchDeckSlideGuidanceResult | null;
  history: PitchDeckSlideGuidanceHistoryItem[];
  activeVersion: number;
  isGenerating: boolean;
  isLoadingHistory: boolean;
  error: string | null;
};

type PitchDeckSlideGuidanceState = {
  [key: string]: GuidanceEntry;
};

const initialState: PitchDeckSlideGuidanceState = {};

const makeKey = (deckId: string, slideKey: PitchDeckSlideKey): string =>
  `${deckId}:${slideKey}`;

const ensureEntry = (
  state: PitchDeckSlideGuidanceState,
  deckId: string,
  slideKey: PitchDeckSlideKey
): GuidanceEntry => {
  const key = makeKey(deckId, slideKey);
  if (!state[key]) {
    state[key] = {
      deckId,
      slideKey,
      current: null,
      history: [],
      activeVersion: 0,
      isGenerating: false,
      isLoadingHistory: false,
      error: null,
    };
  }
  return state[key];
};

export const pitchDeckSlideGuidanceSlice = createSlice({
  name: 'pitchDeckSlideGuidance',
  initialState,
  reducers: {
    setGenerating: (
      state,
      action: PayloadAction<{ deckId: string; slideKey: PitchDeckSlideKey; value: boolean }>
    ) => {
      const entry = ensureEntry(state, action.payload.deckId, action.payload.slideKey);
      entry.isGenerating = action.payload.value;
    },
    setLoadingHistory: (
      state,
      action: PayloadAction<{ deckId: string; slideKey: PitchDeckSlideKey; value: boolean }>
    ) => {
      const entry = ensureEntry(state, action.payload.deckId, action.payload.slideKey);
      entry.isLoadingHistory = action.payload.value;
    },
    setGuidanceError: (
      state,
      action: PayloadAction<{
        deckId: string;
        slideKey: PitchDeckSlideKey;
        error: string | null;
      }>
    ) => {
      const entry = ensureEntry(state, action.payload.deckId, action.payload.slideKey);
      entry.error = action.payload.error;
    },
    setCurrentGuidance: (
      state,
      action: PayloadAction<{
        deckId: string;
        slideKey: PitchDeckSlideKey;
        value: PitchDeckSlideGuidanceResult | null;
      }>
    ) => {
      const entry = ensureEntry(state, action.payload.deckId, action.payload.slideKey);
      entry.current = action.payload.value;
    },
    setGuidanceHistory: (
      state,
      action: PayloadAction<{
        deckId: string;
        slideKey: PitchDeckSlideKey;
        value: PitchDeckSlideGuidanceHistoryItem[];
      }>
    ) => {
      const entry = ensureEntry(state, action.payload.deckId, action.payload.slideKey);
      entry.history = action.payload.value;
      entry.activeVersion = 0;
    },
    setActiveVersion: (
      state,
      action: PayloadAction<{
        deckId: string;
        slideKey: PitchDeckSlideKey;
        value: number;
      }>
    ) => {
      const entry = ensureEntry(state, action.payload.deckId, action.payload.slideKey);
      const upperBound = Math.max(0, entry.history.length - 1);
      entry.activeVersion = Math.min(Math.max(action.payload.value, 0), upperBound);
    },
    reset: () => initialState,
  },
});

export const PitchDeckSlideGuidanceActions = pitchDeckSlideGuidanceSlice.actions;
export default pitchDeckSlideGuidanceSlice.reducer;
