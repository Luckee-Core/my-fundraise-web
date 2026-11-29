import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type SaveStatus = 'idle' | 'saving' | 'success' | 'error';
type LoadStatus = 'idle' | 'loading' | 'ready' | 'error';

/** Investor discovery UI flags — primitives only (web ADR 001). */
type InvestorDiscoveryBuilderState = {
  isStartRunModalOpen: boolean;
  saveStatus: SaveStatus;
  saveError: string;
  listLoadStatus: LoadStatus;
  detailLoadStatus: LoadStatus;
  detailError: string;
  reviewingCandidateId: string;
  actionError: string;
};

const initialState: InvestorDiscoveryBuilderState = {
  isStartRunModalOpen: false,
  saveStatus: 'idle',
  saveError: '',
  listLoadStatus: 'idle',
  detailLoadStatus: 'idle',
  detailError: '',
  reviewingCandidateId: '',
  actionError: '',
};

export const investorDiscoveryBuilderSlice = createSlice({
  name: 'investorDiscoveryBuilder',
  initialState,
  reducers: {
    openStartRunModal: (state) => {
      state.isStartRunModalOpen = true;
      state.saveStatus = 'idle';
      state.saveError = '';
    },
    closeStartRunModal: (state) => {
      state.isStartRunModalOpen = false;
    },
    setSaveStatus: (state, action: PayloadAction<SaveStatus>) => {
      state.saveStatus = action.payload;
    },
    setSaveError: (state, action: PayloadAction<string>) => {
      state.saveError = action.payload;
    },
    setListLoadStatus: (state, action: PayloadAction<LoadStatus>) => {
      state.listLoadStatus = action.payload;
    },
    setDetailLoadStatus: (state, action: PayloadAction<LoadStatus>) => {
      state.detailLoadStatus = action.payload;
    },
    setDetailError: (state, action: PayloadAction<string>) => {
      state.detailError = action.payload;
    },
    setReviewingCandidateId: (state, action: PayloadAction<string>) => {
      state.reviewingCandidateId = action.payload;
    },
    setActionError: (state, action: PayloadAction<string>) => {
      state.actionError = action.payload;
    },
    reset: () => initialState,
  },
});

export const InvestorDiscoveryBuilderActions = investorDiscoveryBuilderSlice.actions;
export default investorDiscoveryBuilderSlice.reducer;
