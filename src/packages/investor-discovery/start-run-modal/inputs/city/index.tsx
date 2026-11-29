'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { fieldStyles } from '../field-styles';

export const CityInput = () => {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.currentInvestorDiscoveryRunDraft);

  return (
    <label className={fieldStyles.field}>
      <span className={fieldStyles.label}>City</span>
      <input
        className={fieldStyles.input}
        placeholder={'Philadelphia'}
        value={draft.city}
        onChange={(e) => {
          dispatch(CurrentInvestorDiscoveryRunDraftActions.patchCurrentInvestorDiscoveryRunDraft({ city: e.target.value }));
        }}
      />
    </label>
  );
};
