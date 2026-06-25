import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Investor } from '@/model/investor';

type InvestorsState = {
  [key: string]: Investor;
};

const initialState: InvestorsState = {};

export const investorsSlice = createSlice({
  name: 'investors',
  initialState,
  reducers: {
    setInvestors: (_state, action: PayloadAction<Investor[]>) => {
      const normalized: InvestorsState = {};
      action.payload.forEach((investor) => {
        normalized[investor.id] = investor;
      });
      return normalized;
    },
    upsertInvestor: (state, action: PayloadAction<Investor>) => {
      state[action.payload.id] = action.payload;
    },
    removeInvestor: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const InvestorsActions = investorsSlice.actions;
export default investorsSlice.reducer;
