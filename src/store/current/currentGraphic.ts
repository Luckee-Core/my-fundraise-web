import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Graphic } from '@/api/graphics';

const emptyGraphic = (): Graphic => ({
  id: '',
  title: '',
  canvasWidthPx: 1080,
  canvasHeightPx: 1080,
  metadata: {},
  createdAt: '',
  updatedAt: '',
});

const initialState: Graphic = emptyGraphic();

export const currentGraphicSlice = createSlice({
  name: 'currentGraphic',
  initialState,
  reducers: {
    setCurrentGraphic: (_state, action: PayloadAction<Graphic>) => action.payload,
    resetCurrentGraphic: () => emptyGraphic(),
  },
});

export const CurrentGraphicActions = currentGraphicSlice.actions;
export const currentGraphicReducer = currentGraphicSlice.reducer;
