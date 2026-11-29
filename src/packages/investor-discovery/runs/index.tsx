'use client';

import { useMemo } from 'react';
import { useAppSelector } from '@/store';
import { InvestorDiscoveryRunRow } from './row';

export const InvestorDiscoveryRuns = () => {
  const runsById = useAppSelector((state) => state.investorDiscoveryRuns);
  const builder = useAppSelector((state) => state.investorDiscoveryBuilder);
  const runs = useMemo(
    () => Object.values(runsById).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [runsById],
  );

  if (runs.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>
          {builder.listLoadStatus === 'loading'
            ? 'Loading searches…'
            : builder.listLoadStatus === 'error'
              ? 'Could not load searches. Is the Express server running?'
              : 'No searches yet. Start one with “New search”.'}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.headRow}>
            <th className={styles.th}>Search</th>
            <th className={styles.th}>Status</th>
            <th className={styles.thRight}>Candidates</th>
            <th className={styles.thRight}>Sites</th>
            <th className={styles.thRight}>Cost</th>
            <th className={styles.thRight}>Started</th>
          </tr>
        </thead>
        <tbody>
          {runs.map((run) => (
            <InvestorDiscoveryRunRow key={run.id} run={run} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  tableWrap: `
    overflow-x-auto rounded-lg border border-gray-200 bg-white
  `,
  table: `
    min-w-full border-collapse text-left text-sm
  `,
  headRow: `
    border-b border-gray-200 bg-gray-50
  `,
  th: `
    px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-600
  `,
  thRight: `
    px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-600
  `,
  empty: `
    rounded-lg border border-dashed border-gray-200 bg-white py-12 text-center
  `,
  emptyText: `
    text-sm text-gray-500
  `,
};
