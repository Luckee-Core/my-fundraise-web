import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type InvestorDetailLoadStatus = 'idle' | 'loading' | 'ready' | 'error';

type InvestorBuilderState = {
  isEditing: boolean;
  isSaving: boolean;
  isAddInvestorModalOpen: boolean;
  lastOpenedInvestorId: string | null;
  lastCreatedInvestorId: string | null;
  detailLoadStatus: InvestorDetailLoadStatus;
};

const initialState: InvestorBuilderState = {
  isEditing: false,
  isSaving: false,
  isAddInvestorModalOpen: false,
  lastOpenedInvestorId: null,
  lastCreatedInvestorId: null,
  detailLoadStatus: 'idle',
};

export const investorBuilderSlice = createSlice({
  name: 'investorBuilder',
  initialState,
  reducers: {
    setIsEditing: (state, action: PayloadAction<boolean>) => {
      state.isEditing = action.payload;
    },
    setIsSaving: (state, action: PayloadAction<boolean>) => {
      state.isSaving = action.payload;
    },
    setAddInvestorModalOpen: (state, action: PayloadAction<boolean>) => {
      state.isAddInvestorModalOpen = action.payload;
    },
    setLastOpenedInvestorId: (state, action: PayloadAction<string | null>) => {
      state.lastOpenedInvestorId = action.payload;
      if (!action.payload) {
        state.detailLoadStatus = 'idle';
      }
    },
    setLastCreatedInvestorId: (state, action: PayloadAction<string | null>) => {
      state.lastCreatedInvestorId = action.payload;
    },
    setDetailLoadStatus: (state, action: PayloadAction<InvestorDetailLoadStatus>) => {
      state.detailLoadStatus = action.payload;
    },
    reset: () => initialState,
  },
});

export const InvestorBuilderActions = investorBuilderSlice.actions;
export default investorBuilderSlice.reducer;
