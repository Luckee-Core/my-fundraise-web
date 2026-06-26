import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BusinessFact } from '@/model/business-context';

type BusinessFactsState = {
  [key: string]: BusinessFact;
};

const initialState: BusinessFactsState = {};

export const businessFactsSlice = createSlice({
  name: 'businessFacts',
  initialState,
  reducers: {
    setBusinessFacts: (_state, action: PayloadAction<BusinessFact[]>) => {
      const normalized: BusinessFactsState = {};
      action.payload.forEach((fact) => {
        normalized[fact.id] = fact;
      });
      return normalized;
    },
    upsertBusinessFact: (state, action: PayloadAction<BusinessFact>) => {
      state[action.payload.id] = action.payload;
    },
    removeBusinessFact: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const BusinessFactsActions = businessFactsSlice.actions;
export default businessFactsSlice.reducer;
