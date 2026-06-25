import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Graphic } from '@/api/graphics';

type GraphicsState = Record<string, Graphic>;

const initialState: GraphicsState = {};

export const graphicsSlice = createSlice({
  name: 'graphics',
  initialState,
  reducers: {
    setGraphics: (_state, action: PayloadAction<Graphic[]>) => {
      const normalized: GraphicsState = {};
      action.payload.forEach((graphic) => {
        normalized[graphic.id] = graphic;
      });
      return normalized;
    },
    upsertGraphics: (state, action: PayloadAction<Graphic[]>) => {
      action.payload.forEach((graphic) => {
        state[graphic.id] = graphic;
      });
    },
    removeGraphic: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const GraphicsActions = graphicsSlice.actions;
export const graphicsReducer = graphicsSlice.reducer;
