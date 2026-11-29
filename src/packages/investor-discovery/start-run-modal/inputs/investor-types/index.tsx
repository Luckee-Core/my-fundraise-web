'use client';

import {
  INVESTOR_DISCOVERY_INVESTOR_TYPE_LABELS,
  INVESTOR_DISCOVERY_INVESTOR_TYPES,
  type InvestorDiscoveryInvestorType,
} from '@/model/investor-discovery';
import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { fieldStyles } from '../field-styles';

export const InvestorTypesInput = () => {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.currentInvestorDiscoveryRunDraft);

  const toggle = (type: InvestorDiscoveryInvestorType) => {
    const next = draft.investorTypes.includes(type)
      ? draft.investorTypes.filter((t) => t !== type)
      : [...draft.investorTypes, type];
    dispatch(CurrentInvestorDiscoveryRunDraftActions.patchCurrentInvestorDiscoveryRunDraft({ investorTypes: next }));
  };

  return (
    <div className={fieldStyles.field}>
      <span className={fieldStyles.label}>Investor types</span>
      <div className={styles.chips}>
        {INVESTOR_DISCOVERY_INVESTOR_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            className={draft.investorTypes.includes(type) ? styles.chipOn : styles.chipOff}
            onClick={() => {
              toggle(type);
            }}
          >
            {INVESTOR_DISCOVERY_INVESTOR_TYPE_LABELS[type]}
          </button>
        ))}
      </div>
      <span className={fieldStyles.hint}>None selected = all types.</span>
    </div>
  );
};

const styles = {
  chips: `
    flex flex-wrap gap-2
  `,
  chipOn: `
    cursor-pointer rounded-full border border-blue-600 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700
  `,
  chipOff: `
    cursor-pointer rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-600
    hover:bg-gray-50
  `,
};
