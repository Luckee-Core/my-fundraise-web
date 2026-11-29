'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { fieldStyles } from '../field-styles';

export const ResultsPerQueryInput = () => {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.currentInvestorDiscoveryRunDraft);

  return (
    <label className={fieldStyles.field}>
      <span className={fieldStyles.label}>Results per search</span>
      <input
        type="number"
        min={1}
        max={20}
        className={fieldStyles.input}
        value={draft.resultsPerQuery}
        onChange={(e) => {
          const value = Math.max(1, Math.min(20, Number(e.target.value) || 1));
          dispatch(CurrentInvestorDiscoveryRunDraftActions.patchCurrentInvestorDiscoveryRunDraft({ resultsPerQuery: value }));
        }}
      />
      <span className={fieldStyles.hint}>Top links kept per search.</span>
    </label>
  );
};
