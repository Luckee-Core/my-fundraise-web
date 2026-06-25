import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { BlogStudioLedgerTurn } from '@/model/pitch-deck';

export type PitchDeckSlideStudioState = {
  turnsByLedgerKey: Record<string, BlogStudioLedgerTurn[]>;
  isPostingMessage: boolean;
  isLoadingLedger: boolean;
  chatPostError: string | null;
};

const initialState: PitchDeckSlideStudioState = {
  turnsByLedgerKey: {},
  isPostingMessage: false,
  isLoadingLedger: false,
  chatPostError: null,
};

export const pitchDeckSlideStudioSlice = createSlice({
  name: 'pitchDeckSlideStudio',
  initialState,
  reducers: {
    setLoadingLedger: (state, action: PayloadAction<boolean>) => {
      state.isLoadingLedger = action.payload;
    },
    setLedger: (
      state,
      action: PayloadAction<{ ledgerKey: string; turns: BlogStudioLedgerTurn[] }>,
    ) => {
      state.turnsByLedgerKey[action.payload.ledgerKey] = action.payload.turns;
    },
    appendTurn: (
      state,
      action: PayloadAction<{ ledgerKey: string; turn: BlogStudioLedgerTurn }>,
    ) => {
      const { ledgerKey, turn } = action.payload;
      const cur = state.turnsByLedgerKey[ledgerKey] ?? [];
      state.turnsByLedgerKey[ledgerKey] = [...cur, turn];
    },
    setPostingMessage: (state, action: PayloadAction<boolean>) => {
      state.isPostingMessage = action.payload;
    },
    setChatPostError: (state, action: PayloadAction<string | null>) => {
      state.chatPostError = action.payload;
    },
    reset: () => initialState,
  },
});

export const PitchDeckSlideStudioActions = pitchDeckSlideStudioSlice.actions;
export default pitchDeckSlideStudioSlice.reducer;
