'use client';

import { useAppDispatch } from '@/store';
import { InvestorDiscoveryBuilderActions } from '@/store/builders';

export const NewSearchButton = () => {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      className={styles.primaryButton}
      onClick={() => {
        dispatch(InvestorDiscoveryBuilderActions.openStartRunModal());
      }}
    >
      New search
    </button>
  );
};

const styles = {
  primaryButton: `
    shrink-0 cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white
    transition-colors hover:bg-blue-700
  `,
};
