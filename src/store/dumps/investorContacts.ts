import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { InvestorContact } from '@/model/investor';

type InvestorContactsState = {
  [key: string]: InvestorContact;
};

const initialState: InvestorContactsState = {};

export const investorContactsSlice = createSlice({
  name: 'investorContacts',
  initialState,
  reducers: {
    setInvestorContacts: (_state, action: PayloadAction<InvestorContact[]>) => {
      const normalized: InvestorContactsState = {};
      action.payload.forEach((contact) => {
        normalized[contact.id] = contact;
      });
      return normalized;
    },
    upsertInvestorContact: (state, action: PayloadAction<InvestorContact>) => {
      state[action.payload.id] = action.payload;
    },
    /**
     * Replaces all cached contacts for one investor (used after GET filtered by investorId).
     */
    replaceInvestorContactsForInvestor: (
      state,
      action: PayloadAction<{ investorId: string; contacts: InvestorContact[] }>
    ) => {
      const { investorId, contacts } = action.payload;
      Object.keys(state).forEach((id) => {
        if (state[id]?.investorId === investorId) {
          delete state[id];
        }
      });
      contacts.forEach((c) => {
        state[c.id] = c;
      });
    },
    removeInvestorContactsForInvestor: (state, action: PayloadAction<string>) => {
      const investorId = action.payload;
      Object.keys(state).forEach((id) => {
        if (state[id]?.investorId === investorId) {
          delete state[id];
        }
      });
    },
    removeInvestorContact: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const InvestorContactsActions = investorContactsSlice.actions;
export default investorContactsSlice.reducer;
