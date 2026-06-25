import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { YoutubeTranscript } from '@/model';

type YoutubeTranscriptsState = {
  [key: string]: YoutubeTranscript;
};

const initialState: YoutubeTranscriptsState = {};

export const youtubeTranscriptsSlice = createSlice({
  name: 'youtubeTranscripts',
  initialState,
  reducers: {
    setYoutubeTranscripts: (_state, action: PayloadAction<YoutubeTranscript[]>) => {
      const normalized: YoutubeTranscriptsState = {};
      action.payload.forEach((transcript) => {
        normalized[transcript.id] = transcript;
      });
      return normalized;
    },
    upsertYoutubeTranscript: (state, action: PayloadAction<YoutubeTranscript>) => {
      state[action.payload.id] = action.payload;
    },
    removeYoutubeTranscript: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const YoutubeTranscriptsActions = youtubeTranscriptsSlice.actions;
export default youtubeTranscriptsSlice.reducer;
