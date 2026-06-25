import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PitchDeckIntroSlideGraphic } from '@/model/pitch-deck';

/**
 * Junction rows: each `PitchDeckIntroSlideGraphic` links a pitch deck + intro slide key to an optional image graphic id.
 * Normalized by junction row id; join to `pitchDecks` / `imageGraphics` via foreign keys on each row.
 */
type PitchDeckIntroSlideGraphicJunctionsState = Record<string, PitchDeckIntroSlideGraphic>;

const initialState: PitchDeckIntroSlideGraphicJunctionsState = {};

export const pitchDeckIntroSlideGraphicJunctionsSlice = createSlice({
  name: 'pitchDeckIntroSlideGraphicJunctions',
  initialState,
  reducers: {
    setJunctionsForPitchDeck: (
      state,
      action: PayloadAction<{ pitchDeckId: string; rows: PitchDeckIntroSlideGraphic[] }>,
    ) => {
      const { pitchDeckId, rows } = action.payload;
      for (const id of Object.keys(state)) {
        if (state[id].pitchDeckId === pitchDeckId) {
          delete state[id];
        }
      }
      for (const row of rows) {
        state[row.id] = row;
      }
    },
    upsertJunction: (state, action: PayloadAction<PitchDeckIntroSlideGraphic>) => {
      const row = action.payload;
      for (const id of Object.keys(state)) {
        const cur = state[id];
        if (
          cur.pitchDeckId === row.pitchDeckId &&
          cur.slideKey === row.slideKey &&
          id !== row.id
        ) {
          delete state[id];
        }
      }
      state[row.id] = row;
    },
    removeJunction: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const PitchDeckIntroSlideGraphicJunctionsActions =
  pitchDeckIntroSlideGraphicJunctionsSlice.actions;
export default pitchDeckIntroSlideGraphicJunctionsSlice.reducer;
