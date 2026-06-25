import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PitchDeckDataPoint } from '@/model/pitch-deck';

type PitchDeckDataPointsState = {
  [key: string]: PitchDeckDataPoint;
};

const initialState: PitchDeckDataPointsState = {};

export const pitchDeckDataPointsSlice = createSlice({
  name: 'pitchDeckDataPoints',
  initialState,
  reducers: {
    setPitchDeckDataPoints: (_state, action: PayloadAction<PitchDeckDataPoint[]>) => {
      const normalized: PitchDeckDataPointsState = {};
      action.payload.forEach((point) => {
        normalized[point.id] = point;
      });
      return normalized;
    },
    upsertPitchDeckDataPoint: (state, action: PayloadAction<PitchDeckDataPoint>) => {
      state[action.payload.id] = action.payload;
    },
    removePitchDeckDataPoint: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const PitchDeckDataPointsActions = pitchDeckDataPointsSlice.actions;
export default pitchDeckDataPointsSlice.reducer;
