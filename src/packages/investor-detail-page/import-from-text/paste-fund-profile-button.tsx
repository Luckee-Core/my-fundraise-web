'use client';

import { useState } from 'react';
import { ImportInvestorFirmProfileModal } from './import-investor-firm-profile-modal';

export const InvestorDetailPasteFundProfileButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={styles.btnSecondary} onClick={() => setOpen(true)}>
        Paste fund profile
      </button>
      <ImportInvestorFirmProfileModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
        }}
      />
    </>
  );
};

const styles = {
  btnSecondary: `
    rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 shadow-sm
    hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
  `,
};
