'use client';

import { useAppDispatch } from '@/store';
import { InvestorBuilderActions } from '@/store/builders';

export const InvestorsHeader = () => {
  const dispatch = useAppDispatch();

  const handleOpenAdd = () => {
    dispatch(InvestorBuilderActions.setAddInvestorModalOpen(true));
  };

  return (
    <div className={styles.row}>
      <div>
        <h1 className={styles.title}>Investors</h1>
        <p className={styles.subtitle}>Track firms, thesis notes, and contacts.</p>
      </div>
      <button type="button" className={styles.primaryButton} onClick={handleOpenAdd}>
        Add investor
      </button>
    </div>
  );
};

const styles = {
  row: `
    mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between
  `,
  title: `
    text-xl font-semibold text-gray-900
  `,
  subtitle: `
    mt-1 text-sm text-gray-600
  `,
  primaryButton: `
    shrink-0 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white
    transition-colors hover:bg-blue-700
  `,
};
