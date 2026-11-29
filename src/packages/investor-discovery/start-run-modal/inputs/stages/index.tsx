'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { fieldStyles } from '../field-styles';

export const StagesInput = () => {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.currentInvestorDiscoveryRunDraft);

  return (
    <label className={fieldStyles.field}>
      <span className={fieldStyles.label}>Stages</span>
      <input
        className={fieldStyles.input}
        placeholder={'pre-seed, seed'}
        value={draft.stagesText}
        onChange={(e) => {
          dispatch(CurrentInvestorDiscoveryRunDraftActions.patchCurrentInvestorDiscoveryRunDraft({ stagesText: e.target.value }));
        }}
      />
      <span className={fieldStyles.hint}>Comma separated.</span>
    </label>
  );
};
