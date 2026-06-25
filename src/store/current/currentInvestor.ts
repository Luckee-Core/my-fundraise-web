import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Investor } from '@/model/investor';

type CurrentInvestorState = Investor | null;

const initialState: CurrentInvestorState = null;

export const currentInvestorSlice = createSlice({
  name: 'currentInvestor',
  initialState: initialState as CurrentInvestorState,
  reducers: {
    setCurrentInvestor: (state, action: PayloadAction<Investor | null>) => {
      return action.payload;
    },
    updateCurrentInvestor: (state, action: PayloadAction<Partial<Investor>>) => {
      if (state) {
        return { ...state, ...action.payload };
      }
      return state;
    },
    reset: () => null,
  },
});

export const CurrentInvestorActions = currentInvestorSlice.actions;
export default currentInvestorSlice.reducer;
