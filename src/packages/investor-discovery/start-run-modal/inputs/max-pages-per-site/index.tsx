'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { fieldStyles } from '../field-styles';

export const MaxPagesPerSiteInput = () => {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.currentInvestorDiscoveryRunDraft);

  return (
    <label className={fieldStyles.field}>
      <span className={fieldStyles.label}>Pages per site</span>
      <input
        type="number"
        min={1}
        max={10}
        className={fieldStyles.input}
        value={draft.maxPagesPerSite}
        onChange={(e) => {
          const value = Math.max(1, Math.min(10, Number(e.target.value) || 1));
          dispatch(CurrentInvestorDiscoveryRunDraftActions.patchCurrentInvestorDiscoveryRunDraft({ maxPagesPerSite: value }));
        }}
      />
      <span className={fieldStyles.hint}>Home + team / thesis / portfolio pages.</span>
    </label>
  );
};
