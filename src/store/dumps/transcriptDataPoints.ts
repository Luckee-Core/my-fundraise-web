import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TranscriptDataPoint } from '@/model';

type TranscriptDataPointsState = {
  [key: string]: TranscriptDataPoint;
};

const initialState: TranscriptDataPointsState = {};

export const transcriptDataPointsSlice = createSlice({
  name: 'transcriptDataPoints',
  initialState,
  reducers: {
    setTranscriptDataPoints: (_state, action: PayloadAction<TranscriptDataPoint[]>) => {
      const normalized: TranscriptDataPointsState = {};
      action.payload.forEach((point) => {
        normalized[point.id] = point;
      });
      return normalized;
    },
    upsertTranscriptDataPoint: (state, action: PayloadAction<TranscriptDataPoint>) => {
      state[action.payload.id] = action.payload;
    },
    mergeTranscriptDataPoints: (state, action: PayloadAction<TranscriptDataPoint[]>) => {
      for (const point of action.payload) {
        state[point.id] = point;
      }
    },
    removeTranscriptDataPoint: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const TranscriptDataPointsActions = transcriptDataPointsSlice.actions;
export default transcriptDataPointsSlice.reducer;
