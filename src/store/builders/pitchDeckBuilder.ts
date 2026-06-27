import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type PitchDeckBuilderState = {
  isCreateModalOpen: boolean;
  isAddSlideModalOpen: boolean;
  isSaving: boolean;
  errorMessage: string | null;
  selectedDeckId: string | null;
  isBuilderOverflowMenuOpen: boolean;
};

const initialState: PitchDeckBuilderState = {
  isCreateModalOpen: false,
  isAddSlideModalOpen: false,
  isSaving: false,
  errorMessage: null,
  selectedDeckId: null,
  isBuilderOverflowMenuOpen: false,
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
    openAddSlideModal: (state) => {
      state.isAddSlideModalOpen = true;
    },
    closeAddSlideModal: (state) => {
      state.isAddSlideModalOpen = false;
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
    setBuilderOverflowMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.isBuilderOverflowMenuOpen = action.payload;
    },
    reset: () => initialState,
  },
});

export const PitchDeckBuilderActions = pitchDeckBuilderSlice.actions;
export default pitchDeckBuilderSlice.reducer;
