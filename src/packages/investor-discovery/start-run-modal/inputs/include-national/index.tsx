'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { fieldStyles } from '../field-styles';

export const IncludeNationalInput = () => {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.currentInvestorDiscoveryRunDraft);

  return (
    <label className={styles.row}>
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={draft.includeNational}
        onChange={(e) => {
          dispatch(
            CurrentInvestorDiscoveryRunDraftActions.patchCurrentInvestorDiscoveryRunDraft({
              includeNational: e.target.checked,
            }),
          );
        }}
      />
      <span>
        <span className={fieldStyles.label}>Include national investors</span>
        <span className={styles.hint}>
          Off: every search names your city and only investors tied to it are kept. On: also searches national
          “best investors” lists (many more results).
        </span>
      </span>
    </label>
  );
};

const styles = {
  row: `
    flex cursor-pointer items-start gap-2
  `,
  checkbox: `
    mt-0.5 h-4 w-4 cursor-pointer rounded border-gray-300
  `,
  hint: `
    block text-xs text-gray-400
  `,
};
