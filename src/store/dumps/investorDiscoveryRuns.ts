import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { InvestorDiscoveryRun } from '@/model/investor-discovery';

type InvestorDiscoveryRunsState = Record<string, InvestorDiscoveryRun>;

const initialState: InvestorDiscoveryRunsState = {};

export const investorDiscoveryRunsSlice = createSlice({
  name: 'investorDiscoveryRuns',
  initialState,
  reducers: {
    setInvestorDiscoveryRuns: (_state, action: PayloadAction<InvestorDiscoveryRun[]>) => {
      const next: InvestorDiscoveryRunsState = {};
      action.payload.forEach((run) => {
        next[run.id] = run;
      });
      return next;
    },
    upsertInvestorDiscoveryRun: (state, action: PayloadAction<InvestorDiscoveryRun>) => {
      state[action.payload.id] = action.payload;
    },
    reset: () => initialState,
  },
});

export const InvestorDiscoveryRunsActions = investorDiscoveryRunsSlice.actions;
export default investorDiscoveryRunsSlice.reducer;
