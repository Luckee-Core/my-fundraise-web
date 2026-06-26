import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BusinessContextSection } from '@/model/business-context';

type BusinessContextSectionsState = {
  [key: string]: BusinessContextSection;
};

const initialState: BusinessContextSectionsState = {};

export const businessContextSectionsSlice = createSlice({
  name: 'businessContextSections',
  initialState,
  reducers: {
    setBusinessContextSections: (_state, action: PayloadAction<BusinessContextSection[]>) => {
      const normalized: BusinessContextSectionsState = {};
      action.payload.forEach((section) => {
        normalized[section.id] = section;
      });
      return normalized;
    },
    upsertBusinessContextSection: (state, action: PayloadAction<BusinessContextSection>) => {
      state[action.payload.id] = action.payload;
    },
    removeBusinessContextSection: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
    reset: () => initialState,
  },
});

export const BusinessContextSectionsActions = businessContextSectionsSlice.actions;
export default businessContextSectionsSlice.reducer;
