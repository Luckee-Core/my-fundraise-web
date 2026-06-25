'use client';

import { useMemo } from 'react';
import { useAppSelector } from '@/store';
import type { Graphic } from '@/api/graphics';
import { GraphicsTableRow } from './row';
import { graphicsTableShellStyles as shell } from './shell-styles';

/**
 * Sorted table of graphics.
 */
export const GraphicsTable = () => {
  const byId = useAppSelector((s) => s.graphics);

  const rows = useMemo(() => {
    const list = Object.values(byId) as Graphic[];
    return list.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0));
  }, [byId]);

  if (rows.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>No graphics yet. Create one to generate TSX with Cursor.</p>
      </div>
    );
  }

  return (
    <div className={shell.tableViewport}>
      <div className={shell.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.trHead}>
              <th className={styles.th}>Title</th>
              <th className={styles.thMuted}>Canvas</th>
              <th className={styles.thMuted}>Status</th>
              <th className={styles.thMuted}>Updated</th>
              <th className={styles.thActions} aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {rows.map((g) => (
              <GraphicsTableRow key={g.id} graphicId={g.id} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  empty: `rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-10 text-center`,
  emptyText: `text-sm text-gray-600`,
  table: `min-w-full border-collapse text-left text-sm`,
  trHead: `border-b border-gray-200 bg-gray-50`,
  th: `px-3 py-2 font-semibold text-gray-900`,
  thMuted: `px-3 py-2 font-semibold text-gray-500 whitespace-nowrap`,
  thActions: `w-12 px-2 py-2`,
};
