'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { fieldStyles } from '../field-styles';

export const SectorsInput = () => {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.currentInvestorDiscoveryRunDraft);

  return (
    <label className={fieldStyles.field}>
      <span className={fieldStyles.label}>Sectors</span>
      <input
        className={fieldStyles.input}
        placeholder={'fintech, ai'}
        value={draft.sectorsText}
        onChange={(e) => {
          dispatch(CurrentInvestorDiscoveryRunDraftActions.patchCurrentInvestorDiscoveryRunDraft({ sectorsText: e.target.value }));
        }}
      />
      <span className={fieldStyles.hint}>Comma separated. Drives ranked-list and fit queries.</span>
    </label>
  );
};
