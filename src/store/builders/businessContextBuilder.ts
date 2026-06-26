import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type BusinessContextBuilderState = {
  loadStatus: 'idle' | 'loading' | 'loaded' | 'error';
  seedStatus: 'idle' | 'loading' | 'success' | 'error';
  error: string | null;
  isAddSectionOpen: boolean;
  isAddFactSectionId: string | null;
};

const initialState: BusinessContextBuilderState = {
  loadStatus: 'idle',
  seedStatus: 'idle',
  error: null,
  isAddSectionOpen: false,
  isAddFactSectionId: null,
};

export const businessContextBuilderSlice = createSlice({
  name: 'businessContextBuilder',
  initialState,
  reducers: {
    setLoadStatus: (state, action: PayloadAction<BusinessContextBuilderState['loadStatus']>) => {
      state.loadStatus = action.payload;
    },
    setSeedStatus: (state, action: PayloadAction<BusinessContextBuilderState['seedStatus']>) => {
      state.seedStatus = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setIsAddSectionOpen: (state, action: PayloadAction<boolean>) => {
      state.isAddSectionOpen = action.payload;
    },
    setIsAddFactSectionId: (state, action: PayloadAction<string | null>) => {
      state.isAddFactSectionId = action.payload;
    },
    reset: () => initialState,
  },
});

export const BusinessContextBuilderActions = businessContextBuilderSlice.actions;
export default businessContextBuilderSlice.reducer;
