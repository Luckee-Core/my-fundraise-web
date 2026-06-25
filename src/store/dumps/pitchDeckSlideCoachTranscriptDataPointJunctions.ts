import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PitchDeckSlideCoachTranscriptDataPointJunction } from '@/model/pitch-deck';

export const MAX_SELECTED_TRANSCRIPT_DATA_POINTS_FOR_SLIDE_COACH = 25;

type State = Record<string, PitchDeckSlideCoachTranscriptDataPointJunction>;

const initialState: State = {};

const junctionId = (pitchDeckId: string, transcriptDataPointId: string): string =>
  `${pitchDeckId}:${transcriptDataPointId}`;

const maxPositionForDeck = (state: State, pitchDeckId: string): number => {
  let max = -1;
  for (const row of Object.values(state)) {
    if (row.pitchDeckId === pitchDeckId && row.position > max) max = row.position;
  }
  return max;
};

const countForDeck = (state: State, pitchDeckId: string): number => {
  let n = 0;
  for (const row of Object.values(state)) {
    if (row.pitchDeckId === pitchDeckId) n += 1;
  }
  return n;
};

export const pitchDeckSlideCoachTranscriptDataPointJunctionsSlice = createSlice({
  name: 'pitchDeckSlideCoachTranscriptDataPointJunctions',
  initialState,
  reducers: {
    toggleJunction: (
      state,
      action: PayloadAction<{ pitchDeckId: string; transcriptDataPointId: string }>,
    ) => {
      const { pitchDeckId, transcriptDataPointId } = action.payload;
      const id = junctionId(pitchDeckId, transcriptDataPointId);
      if (state[id]) {
        delete state[id];
        return;
      }
      if (countForDeck(state, pitchDeckId) >= MAX_SELECTED_TRANSCRIPT_DATA_POINTS_FOR_SLIDE_COACH) {
        return;
      }
      const position = maxPositionForDeck(state, pitchDeckId) + 1;
      state[id] = { id, pitchDeckId, transcriptDataPointId, position };
    },
    clearForPitchDeck: (state, action: PayloadAction<string>) => {
      const pitchDeckId = action.payload;
      for (const key of Object.keys(state)) {
        if (state[key].pitchDeckId === pitchDeckId) delete state[key];
      }
    },
    clearAll: () => initialState,
    reset: () => initialState,
  },
});

export const PitchDeckSlideCoachTranscriptDataPointJunctionsActions =
  pitchDeckSlideCoachTranscriptDataPointJunctionsSlice.actions;
export default pitchDeckSlideCoachTranscriptDataPointJunctionsSlice.reducer;
