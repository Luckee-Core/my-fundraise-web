import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  EMPTY_INVESTOR_DISCOVERY_RUN_DRAFT,
  type InvestorDiscoveryRunDraft,
} from '@/model/investor-discovery';

/** Start-run form state; inputs patch it, `startInvestorDiscoveryRunThunk()` reads it (web ADR 012). */
export const currentInvestorDiscoveryRunDraftSlice = createSlice({
  name: 'currentInvestorDiscoveryRunDraft',
  initialState: EMPTY_INVESTOR_DISCOVERY_RUN_DRAFT,
  reducers: {
    patchCurrentInvestorDiscoveryRunDraft: (state, action: PayloadAction<Partial<InvestorDiscoveryRunDraft>>) => ({
      ...state,
      ...action.payload,
    }),
    reset: () => EMPTY_INVESTOR_DISCOVERY_RUN_DRAFT,
  },
});

export const CurrentInvestorDiscoveryRunDraftActions = currentInvestorDiscoveryRunDraftSlice.actions;
export default currentInvestorDiscoveryRunDraftSlice.reducer;
