'use client';

import { useEffect } from 'react';
import { INVESTOR_DISCOVERY_PATH } from '@/config/routes';
import { useAppDispatch } from '@/store';
import { listInvestorDiscoveryRunsThunk } from '@/store/thunks/investor-discovery';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import { InvestorDiscoveryHeader } from './header';
import { InvestorDiscoveryRuns } from './runs';
import { StartRunModal } from './start-run-modal';

/** Investor discovery: past runs + "New search" (storage ADR 014). */
export const InvestorDiscoveryPage = () => {
  const dispatch = useAppDispatch();

  useRegisterBreadcrumbTrail(() => [{ label: 'Investor Discovery', href: INVESTOR_DISCOVERY_PATH }], []);

  useEffect(() => {
    void dispatch(listInvestorDiscoveryRunsThunk());
  }, [dispatch]);

  return (
    <div className={styles.page}>
      <InvestorDiscoveryHeader />
      <InvestorDiscoveryRuns />
      <StartRunModal />
    </div>
  );
};

const styles = {
  page: `
    flex h-full min-h-0 flex-col
  `,
};
