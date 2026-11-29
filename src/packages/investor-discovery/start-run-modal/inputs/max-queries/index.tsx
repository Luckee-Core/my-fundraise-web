'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { fieldStyles } from '../field-styles';

export const MaxQueriesInput = () => {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.currentInvestorDiscoveryRunDraft);

  return (
    <label className={fieldStyles.field}>
      <span className={fieldStyles.label}>Google searches</span>
      <input
        type="number"
        min={1}
        max={30}
        className={fieldStyles.input}
        value={draft.maxQueries}
        onChange={(e) => {
          const value = Math.max(1, Math.min(30, Number(e.target.value) || 1));
          dispatch(CurrentInvestorDiscoveryRunDraftActions.patchCurrentInvestorDiscoveryRunDraft({ maxQueries: value }));
        }}
      />
      <span className={fieldStyles.hint}>Each search is one Apify call.</span>
    </label>
  );
};
