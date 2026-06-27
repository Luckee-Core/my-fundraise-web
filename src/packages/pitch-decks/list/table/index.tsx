'use client';

import { useMemo } from 'react';
import { useAppSelector } from '@/store';
import type { PitchDeck } from '@/model/pitch-deck';
import { PitchDecksTableRow } from './row';

export const PitchDecksTable = () => {
  const pitchDecksRecord = useAppSelector((state) => state.pitchDecks);

  const rows = useMemo(() => {
    const list = Object.values(pitchDecksRecord) as PitchDeck[];
    return list.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  }, [pitchDecksRecord]);

  if (rows.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>No pitch decks yet. Create one to get started.</p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.headRow}>
            <th className={styles.th}>Name</th>
            <th className={styles.th}>Type</th>
            <th className={styles.th}>Version</th>
            <th className={styles.th}>Status</th>
            <th className={styles.thRight}>Updated</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((deck) => (
            <PitchDecksTableRow key={deck.id} deck={deck} />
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
    w-full min-w-[640px] border-collapse text-left
  `,
  headRow: `
    border-b border-gray-200 bg-gray-50
  `,
  th: `
    px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500
  `,
  thRight: `
    px-3 py-2 text-right text-xs font-semibold uppercase tracking-wide text-gray-500
  `,
  empty: `
    rounded-lg border border-dashed border-gray-300 bg-white px-6 py-12 text-center
  `,
  emptyText: `
    text-sm text-gray-500
  `,
};
