'use client';

import { useEffect, useMemo, useState } from 'react';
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
  const [searchTerm, setSearchTerm] = useState('');

  useRegisterBreadcrumbTrail(
    () => [{ label: 'Investors', href: INVESTORS_PATH }],
    [],
  );

  useEffect(() => {
    void dispatch(getAllInvestorsThunk());
  }, [dispatch]);

  const memoSearch = useMemo(() => searchTerm, [searchTerm]);

  return (
    <div className={styles.page}>
      <InvestorsHeader />
      <InvestorsFilters searchTerm={memoSearch} onSearchTermChange={setSearchTerm} />
      <InvestorsTable searchTerm={memoSearch} />
      <AddInvestorModal />
    </div>
  );
};

const styles = {
  page: `
    flex h-full min-h-0 flex-col
  `,
};
