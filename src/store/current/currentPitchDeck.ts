import {
  createSlice,
  type PayloadAction,
  type SliceCaseReducers,
  type SliceSelectors,
} from '@reduxjs/toolkit';
import type { CurrentPitchDeck } from '@/model/pitch-deck';

type CurrentPitchDeckState = CurrentPitchDeck | null;

const initialState: CurrentPitchDeckState = null;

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
    reset: () => initialState,
  },
});

export const CurrentPitchDeckActions = currentPitchDeckSlice.actions;
export default currentPitchDeckSlice.reducer;
