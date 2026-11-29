import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type InvestorsFiltersState = {
  searchTerm: string;
};

const initialState: InvestorsFiltersState = {
  searchTerm: '',
};

const investorsFiltersSlice = createSlice({
  name: 'investorsFilters',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    clearFilters: (state) => {
      state.searchTerm = '';
    },
  },
});

export const InvestorsFiltersActions = investorsFiltersSlice.actions;
export default investorsFiltersSlice.reducer;
