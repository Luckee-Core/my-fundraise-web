import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PitchDeckSlideStudioKey } from '@/model/pitch-deck';

type PitchDeckBuilderState = {
  isCreateModalOpen: boolean;
  isSaving: boolean;
  errorMessage: string | null;
  selectedDeckId: string | null;
  /** Active slide tab in Pitch Deck Studio (chat + builder split). */
  activeStudioSlideKey: PitchDeckSlideStudioKey;
  /** Builder column overflow (⋯) menu. */
  isBuilderOverflowMenuOpen: boolean;
  /** Search text for YouTube transcript data points panel (Pitch Deck Studio). */
  transcriptDataPointsContextSearchQuery: string;
  /** When set, limit panel list to one transcript id; empty string = all. */
  transcriptDataPointsContextTranscriptFilterId: string;
};

const initialState: PitchDeckBuilderState = {
  isCreateModalOpen: false,
  isSaving: false,
  errorMessage: null,
  selectedDeckId: null,
  activeStudioSlideKey: 'cover',
  isBuilderOverflowMenuOpen: false,
  transcriptDataPointsContextSearchQuery: '',
  transcriptDataPointsContextTranscriptFilterId: '',
};

export const pitchDeckBuilderSlice = createSlice({
  name: 'pitchDeckBuilder',
  initialState,
  reducers: {
    openCreateModal: (state) => {
      state.isCreateModalOpen = true;
    },
    closeCreateModal: (state) => {
      state.isCreateModalOpen = false;
    },
    setIsSaving: (state, action: PayloadAction<boolean>) => {
      state.isSaving = action.payload;
    },
    setErrorMessage: (state, action: PayloadAction<string | null>) => {
      state.errorMessage = action.payload;
    },
    setSelectedDeckId: (state, action: PayloadAction<string | null>) => {
      state.selectedDeckId = action.payload;
    },
    setActiveStudioSlideKey: (state, action: PayloadAction<PitchDeckSlideStudioKey>) => {
      state.activeStudioSlideKey = action.payload;
    },
    setBuilderOverflowMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.isBuilderOverflowMenuOpen = action.payload;
    },
    setTranscriptDataPointsContextSearchQuery: (state, action: PayloadAction<string>) => {
      state.transcriptDataPointsContextSearchQuery = action.payload;
    },
    setTranscriptDataPointsContextTranscriptFilterId: (state, action: PayloadAction<string>) => {
      state.transcriptDataPointsContextTranscriptFilterId = action.payload;
    },
    resetTranscriptDataPointsContextPanel: (state) => {
      state.transcriptDataPointsContextSearchQuery = '';
      state.transcriptDataPointsContextTranscriptFilterId = '';
    },
    reset: () => initialState,
  },
});

export const PitchDeckBuilderActions = pitchDeckBuilderSlice.actions;
export default pitchDeckBuilderSlice.reducer;
