'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { INVESTOR_DISCOVERY_PATH, INVESTOR_DISCOVERY_RUN_DETAIL_PAGE_PATH } from '@/config/routes';
import { ACTIVE_DISCOVERY_RUN_STATUSES } from '@/model/investor-discovery';
import { useAppDispatch, useAppSelector } from '@/store';
import { loadInvestorDiscoveryRunDetailThunk } from '@/store/thunks/investor-discovery';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import { DiscoveryCandidates } from './candidates';
import { DiscoveryQueries } from './queries';
import { RunActions } from './run-actions';
import { DiscoverySites } from './sites';
import { DiscoveryRunSummary } from './summary';

const POLL_MS = 4000;

/** Detail screen for `currentInvestorDiscoveryRun` (web ADR 008); polls while the run is active. */
export const InvestorDiscoveryRunDetailPage = () => {
  const dispatch = useAppDispatch();
  const current = useAppSelector((state) => state.currentInvestorDiscoveryRun);
  const runId = current?.run.id ?? '';
  const isActive = current ? ACTIVE_DISCOVERY_RUN_STATUSES.includes(current.run.status) : false;

  useRegisterBreadcrumbTrail(
    () => [
      { label: 'Investor Discovery', href: INVESTOR_DISCOVERY_PATH },
      { label: 'Search', href: INVESTOR_DISCOVERY_RUN_DETAIL_PAGE_PATH },
    ],
    [],
  );

  useEffect(() => {
    if (!runId) return;
    void dispatch(loadInvestorDiscoveryRunDetailThunk());
  }, [dispatch, runId]);

  useEffect(() => {
    if (!runId || !isActive) return;
    const id = setInterval(() => {
      void dispatch(loadInvestorDiscoveryRunDetailThunk());
    }, POLL_MS);
    return () => clearInterval(id);
  }, [dispatch, runId, isActive]);

  if (!current) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>No search is open.</p>
        <Link href={INVESTOR_DISCOVERY_PATH} className={styles.link}>
          Back to Investor Discovery
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <DiscoveryRunSummary />
      <RunActions />
      <DiscoveryCandidates />
      <div className={styles.grid}>
        <DiscoveryQueries />
        <DiscoverySites />
      </div>
    </div>
  );
};

const styles = {
  page: `
    flex flex-col gap-6 pb-10
  `,
  grid: `
    grid grid-cols-1 gap-6 lg:grid-cols-2
  `,
  empty: `
    rounded-lg border border-dashed border-gray-200 bg-white py-12 text-center
  `,
  emptyText: `
    text-sm text-gray-500
  `,
  link: `
    mt-2 inline-block cursor-pointer text-sm font-medium text-blue-600 hover:underline
  `,
};
