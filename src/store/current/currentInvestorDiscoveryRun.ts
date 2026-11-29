import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { InvestorDiscoveryRunDetail } from '@/model/investor-discovery';

/** Open run on `/investor-discovery-run-detail-page` (web ADR 008). */
type CurrentInvestorDiscoveryRunState = InvestorDiscoveryRunDetail | null;

export const currentInvestorDiscoveryRunSlice = createSlice({
  name: 'currentInvestorDiscoveryRun',
  initialState: null as CurrentInvestorDiscoveryRunState,
  reducers: {
    setCurrentInvestorDiscoveryRun: (_state, action: PayloadAction<InvestorDiscoveryRunDetail | null>) =>
      action.payload,
    reset: () => null,
  },
});

export const CurrentInvestorDiscoveryRunActions = currentInvestorDiscoveryRunSlice.actions;
export default currentInvestorDiscoveryRunSlice.reducer;
