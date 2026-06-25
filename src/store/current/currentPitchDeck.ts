import {
  createSlice,
  type PayloadAction,
  type SliceCaseReducers,
  type SliceSelectors,
} from '@reduxjs/toolkit';
import type {
  CurrentPitchDeck,
  PitchDeckSlideContent,
  PitchDeckSlideKey,
} from '@/model/pitch-deck';

type CurrentPitchDeckState = CurrentPitchDeck | null;

const initialState: CurrentPitchDeckState = null;

type UpdateSlideFieldPayload = {
  slideKey: PitchDeckSlideKey;
  field: string;
  value: any;
};

type SetSlideDataPayload = {
  slideKey: PitchDeckSlideKey;
  value: Record<string, any>;
};

export const currentPitchDeckSlice = createSlice<
  CurrentPitchDeckState,
  SliceCaseReducers<CurrentPitchDeckState>,
  'currentPitchDeck',
  SliceSelectors<CurrentPitchDeckState>
>({
  name: 'currentPitchDeck',
  initialState,
  reducers: {
    setCurrentPitchDeck: (_state, action: PayloadAction<CurrentPitchDeck | null>) => {
      return action.payload;
    },
    updateCurrentPitchDeckMeta: (state, action: PayloadAction<Partial<CurrentPitchDeck>>) => {
      if (!state) return state;
      return { ...state, ...action.payload };
    },
    setCurrentPitchDeckSlides: (state, action: PayloadAction<PitchDeckSlideContent>) => {
      if (!state) return state;
      state.slides = action.payload;
      return state;
    },
    updateCurrentPitchDeckSlideField: (
      state,
      action: PayloadAction<UpdateSlideFieldPayload>
    ) => {
      if (!state) return state;
      const { slideKey, field, value } = action.payload;
      const existing = state.slides[slideKey] as Record<string, any>;
      state.slides[slideKey] = { ...existing, [field]: value } as any;
      return state;
    },
    setCurrentPitchDeckSlideData: (
      state,
      action: PayloadAction<SetSlideDataPayload>
    ) => {
      if (!state) return state;
      const { slideKey, value } = action.payload;
      state.slides[slideKey] = value as any;
      return state;
    },
    reset: () => initialState,
  },
});

export const CurrentPitchDeckActions = currentPitchDeckSlice.actions;
export default currentPitchDeckSlice.reducer;
