import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PitchDeck } from '@/model/pitch-deck';

type PitchDecksState = {
  [key: string]: PitchDeck;
};

const initialState: PitchDecksState = {};

export const pitchDecksSlice = createSlice({
  name: 'pitchDecks',
  initialState,
  reducers: {
    setPitchDecks: (_state, action: PayloadAction<PitchDeck[]>) => {
      const normalized: PitchDecksState = {};
      action.payload.forEach((deck) => {
        normalized[deck.id] = deck;
      });
      return normalized;
    },
    upsertPitchDeck: (state, action: PayloadAction<PitchDeck>) => {
      state[action.payload.id] = action.payload;
    },
    removePitchDeck: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const PitchDecksActions = pitchDecksSlice.actions;
export default pitchDecksSlice.reducer;
