'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store';
import { setCurrentInvestorThunk } from '@/store/thunks/investors';
import { INVESTOR_DETAIL_PAGE_PATH } from '@/config/routes';
import type { Investor } from '@/model/investor';
import { formatDateWorkedShort } from '@/utils/date-time/formatDateWorkedShort';

const normalize = (value: string) => value.trim().toLowerCase();

export const InvestorsTable = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const investorsRecord = useAppSelector((state) => state.investors);
  const investorContacts = useAppSelector((state) => state.investorContacts);
  const filters = useAppSelector((state) => state.investorsFilters);

  const contactCountByInvestorId = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const contact of Object.values(investorContacts)) {
      counts[contact.investorId] = (counts[contact.investorId] ?? 0) + 1;
    }
    return counts;
  }, [investorContacts]);

  const rows = useMemo(() => {
    const list = Object.values(investorsRecord) as Investor[];
    const q = normalize(filters.searchTerm);
    const filtered =
      q.length === 0
        ? list
        : list.filter((inv) => {
            const hay = `${inv.name} ${inv.website} ${inv.stageFocus}`.toLowerCase();
            return hay.includes(q);
          });
    return filtered.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  }, [investorsRecord, filters.searchTerm]);

  const handleOpen = (investorId: string) => {
    void dispatch(setCurrentInvestorThunk(investorId));
    router.push(INVESTOR_DETAIL_PAGE_PATH);
  };

  if (rows.length === 0) {
    const hasAny = Object.keys(investorsRecord).length > 0;
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>
          {hasAny ? 'No investors match your search.' : 'No investors yet. Create one to get started.'}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.headRow}>
            <th className={styles.th}>Name</th>
            <th className={styles.th}>Website</th>
            <th className={styles.th}>Stage</th>
            <th className={styles.thRight}>Contacts</th>
            <th className={styles.thRight}>Updated</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((inv) => (
            <tr
              key={inv.id}
              className={styles.bodyRow}
              onClick={() => {
                handleOpen(inv.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpen(inv.id);
                }
              }}
              tabIndex={0}
              role="button"
            >
              <td className={styles.tdStrong}>{inv.name}</td>
              <td className={styles.td}>{inv.website || '—'}</td>
              <td className={styles.td}>{inv.stageFocus || '—'}</td>
              <td className={styles.tdRight}>{contactCountByInvestorId[inv.id] ?? 0}</td>
              <td className={styles.tdRightMuted}>{formatDateWorkedShort(inv.updatedAt)}</td>
            </tr>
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
  bodyRow: `
    cursor-pointer border-b border-gray-100 transition-colors hover:bg-blue-50/60
    focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500
  `,
  td: `
    px-4 py-3 text-gray-700
  `,
  tdStrong: `
    px-4 py-3 font-medium text-gray-900
  `,
  tdRight: `
    px-4 py-3 text-right text-gray-800
  `,
  tdRightMuted: `
    px-4 py-3 text-right text-gray-500
  `,
  empty: `
    rounded-lg border border-dashed border-gray-200 bg-white py-12 text-center
  `,
  emptyText: `
    text-sm text-gray-500
  `,
};
