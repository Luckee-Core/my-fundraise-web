import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type CurrentPitchDeckSlideEditorState = {
  activeSlideId: string;
  tsxDraft: string;
  tsxBaselineForPreview: string;
  previewMeasuredContentHeightPx: number | null;
  isSaving: boolean;
};

const initialState: CurrentPitchDeckSlideEditorState = {
  activeSlideId: '',
  tsxDraft: '',
  tsxBaselineForPreview: '',
  previewMeasuredContentHeightPx: null,
  isSaving: false,
};

export const currentPitchDeckSlideEditorSlice = createSlice({
  name: 'currentPitchDeckSlideEditor',
  initialState,
  reducers: {
    hydrateForSlide: (state, action: PayloadAction<{ slideId: string; tsx: string }>) => {
      state.activeSlideId = action.payload.slideId;
      state.tsxDraft = action.payload.tsx;
      state.tsxBaselineForPreview = action.payload.tsx;
      state.previewMeasuredContentHeightPx = null;
    },
    resetSlideEditorState: () => initialState,
    setTsxDraft: (state, action: PayloadAction<string>) => {
      state.tsxDraft = action.payload;
    },
    alignTsxBaselineToCurrentDraft: (state) => {
      state.tsxBaselineForPreview = state.tsxDraft;
    },
    syncTsxBaselineAfterSave: (state) => {
      state.tsxBaselineForPreview = state.tsxDraft;
    },
    setIsSaving: (state, action: PayloadAction<boolean>) => {
      state.isSaving = action.payload;
    },
    setPreviewMeasuredContentHeightPx: (state, action: PayloadAction<number | null>) => {
      state.previewMeasuredContentHeightPx = action.payload;
    },
  },
});

export const CurrentPitchDeckSlideEditorActions = currentPitchDeckSlideEditorSlice.actions;
export const currentPitchDeckSlideEditorReducer = currentPitchDeckSlideEditorSlice.reducer;
