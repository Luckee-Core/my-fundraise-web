import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PitchDeckSlide } from '@/model/pitch-deck';

type PitchDeckSlidesState = {
  [key: string]: PitchDeckSlide;
};

const initialState: PitchDeckSlidesState = {};

export const pitchDeckSlidesSlice = createSlice({
  name: 'pitchDeckSlides',
  initialState,
  reducers: {
    setPitchDeckSlides: (_state, action: PayloadAction<PitchDeckSlide[]>) => {
      const normalized: PitchDeckSlidesState = {};
      action.payload.forEach((slide) => {
        normalized[slide.id] = slide;
      });
      return normalized;
    },
    upsertPitchDeckSlide: (state, action: PayloadAction<PitchDeckSlide>) => {
      state[action.payload.id] = action.payload;
    },
    removePitchDeckSlide: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const PitchDeckSlidesActions = pitchDeckSlidesSlice.actions;
export default pitchDeckSlidesSlice.reducer;
