import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { InvestorCandidate } from '@/model/investor-discovery';

/** Candidates for the open discovery run, keyed by id. */
type InvestorCandidatesState = Record<string, InvestorCandidate>;

const initialState: InvestorCandidatesState = {};

export const investorCandidatesSlice = createSlice({
  name: 'investorCandidates',
  initialState,
  reducers: {
    setInvestorCandidates: (_state, action: PayloadAction<InvestorCandidate[]>) => {
      const next: InvestorCandidatesState = {};
      action.payload.forEach((candidate) => {
        next[candidate.id] = candidate;
      });
      return next;
    },
    upsertInvestorCandidate: (state, action: PayloadAction<InvestorCandidate>) => {
      const existing = state[action.payload.id];
      state[action.payload.id] = {
        ...action.payload,
        sources: action.payload.sources.length ? action.payload.sources : existing?.sources ?? [],
      };
    },
    reset: () => initialState,
  },
});

export const InvestorCandidatesActions = investorCandidatesSlice.actions;
export default investorCandidatesSlice.reducer;
