'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/store';
import { getAllInvestorsThunk } from '@/store/thunks/investors';
import { INVESTORS_PATH } from '@/config/routes';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import { InvestorsHeader } from './header';
import { InvestorsFilters } from './filters';
import { InvestorsTable } from './table';
import { AddInvestorModal } from './add-investor-modal';

export const InvestorsPage = () => {
  const dispatch = useAppDispatch();

  useRegisterBreadcrumbTrail(
    () => [{ label: 'Investors', href: INVESTORS_PATH }],
    [],
  );

  useEffect(() => {
    void dispatch(getAllInvestorsThunk());
  }, [dispatch]);

  return (
    <div className={styles.page}>
      <InvestorsHeader />
      <InvestorsFilters />
      <InvestorsTable />
      <AddInvestorModal />
    </div>
  );
};

const styles = {
  page: `
    flex h-full min-h-0 flex-col
  `,
};
