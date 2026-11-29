'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { fieldStyles } from '../field-styles';

export const ExtraQueriesInput = () => {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.currentInvestorDiscoveryRunDraft);

  return (
    <label className={fieldStyles.field}>
      <span className={fieldStyles.label}>Extra Google queries</span>
      <textarea
        className={fieldStyles.input} rows={3}
        placeholder={'best climate angels 2026\nphiladelphia fintech angel group'}
        value={draft.extraQueriesText}
        onChange={(e) => {
          dispatch(CurrentInvestorDiscoveryRunDraftActions.patchCurrentInvestorDiscoveryRunDraft({ extraQueriesText: e.target.value }));
        }}
      />
      <span className={fieldStyles.hint}>One per line (optional).</span>
    </label>
  );
};
