'use client';

import { useMemo } from 'react';
import { useAppSelector } from '@/store';
import { DiscoveryCandidateRow } from './row';

/** Candidates for the open run, best fit then most mentioned first. */
export const DiscoveryCandidates = () => {
  const candidatesById = useAppSelector((state) => state.investorCandidates);
  const candidates = useMemo(
    () =>
      Object.values(candidatesById).sort(
        (a, b) => (b.fitScore ?? -1) - (a.fitScore ?? -1) || b.mentionCount - a.mentionCount || a.name.localeCompare(b.name),
      ),
    [candidatesById],
  );

  return (
    <section>
      <h2 className={styles.heading}>Candidates ({candidates.length})</h2>
      {candidates.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyText}>Candidates appear here after sites are read and extracted.</p>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr className={styles.headRow}>
                <th className={styles.thRight}>Fit</th>
                <th className={styles.th}>Investor</th>
                <th className={styles.th}>Focus</th>
                <th className={styles.th}>Evidence</th>
                <th className={styles.thRight}>Review</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((candidate) => (
                <DiscoveryCandidateRow key={candidate.id} candidate={candidate} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

const styles = {
  heading: `
    mb-2 text-sm font-semibold uppercase tracking-wide text-gray-600
  `,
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
    rounded-lg border border-dashed border-gray-200 bg-white py-10 text-center
  `,
  emptyText: `
    text-sm text-gray-500
  `,
};
