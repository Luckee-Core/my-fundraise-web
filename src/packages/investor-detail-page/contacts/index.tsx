'use client';

import { useEffect, useMemo, useState } from 'react';
import { Users } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { deleteInvestorContactThunk } from '@/store/thunks/investor-contacts';
import type { InvestorContact } from '@/model/investor';
import { formatDateMedium } from '@/utils/date-time';
import { InvestorContactCreateModal, InvestorContactEditModal } from '../contact-modal';

const PAGE_SIZE = 10;

const normalizeFirmKey = (firm: string | undefined): string => {
  const t = firm?.trim().toLowerCase() ?? '';
  return t;
};

export const InvestorDetailContactsPanel = () => {
  const dispatch = useAppDispatch();
  const investor = useAppSelector((state) => state.currentInvestor);
  const investorsById = useAppSelector((state) => state.investors);
  const investorBuilder = useAppSelector((state) => state.investorBuilder);
  const { detailLoadStatus } = investorBuilder;
  const investorContacts = useAppSelector((state) => state.investorContacts);

  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const investorId = investor?.id ?? '';

  const firmKey = useMemo(() => normalizeFirmKey(investor?.firm), [investor?.firm]);

  /**
   * When the same firm exists as multiple investor rows (duplicate CRM entries), show one combined
   * contact list so pasted/imported people are not "missing" on the row you opened.
   */
  const relatedInvestorIds = useMemo(() => {
    if (!investorId) {
      return [] as string[];
    }
    if (!firmKey) {
      return [investorId];
    }
    const ids = Object.values(investorsById)
      .filter((inv) => normalizeFirmKey(inv.firm) === firmKey)
      .map((inv) => inv.id);
    const unique = Array.from(new Set(ids));
    return unique.length ? unique : [investorId];
  }, [firmKey, investorId, investorsById]);

  const mergedAcrossRows = relatedInvestorIds.length > 1;

  const relatedIdSet = useMemo(() => new Set(relatedInvestorIds), [relatedInvestorIds]);

  const contacts = useMemo(() => {
    if (!investorId) {
      return [] as InvestorContact[];
    }
    return Object.values(investorContacts)
      .filter((c) => relatedIdSet.has(c.investorId))
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }, [investorContacts, investorId, relatedIdSet]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset paging when the visible set changes
    setPage(1);
  }, [investorId, contacts.length, mergedAcrossRows]);

  const totalPages = Math.max(1, Math.ceil(contacts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const pagedContacts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return contacts.slice(start, start + PAGE_SIZE);
  }, [contacts, safePage]);

  const handleCloseEdit = () => {
    setEditingContactId(null);
  };

  const handleDelete = async (contactId: string) => {
    const ok = window.confirm('Delete this contact?');
    if (!ok) {
      return;
    }
    await dispatch(deleteInvestorContactThunk(contactId));
    setEditingContactId((current) => (current === contactId ? null : current));
  };

  if (!investorId) {
    return null;
  }

  const isInitialContactsLoad = detailLoadStatus !== 'ready' && contacts.length === 0;

  if (isInitialContactsLoad) {
    return (
      <div className={styles.panel}>
        <p className={styles.loading}>Loading contacts…</p>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      {mergedAcrossRows ? (
        <p className={styles.mergeHint}>
          Showing contacts for this firm across {relatedInvestorIds.length} investor records in your list (matched
          by firm name).
        </p>
      ) : null}
      {contacts.length === 0 ? (
        <div className={styles.emptyState}>
          <Users className={styles.emptyIcon} />
          <p className={styles.emptyTitle}>No contacts yet</p>
          <p className={styles.emptyHint}>
            Add people at this firm so you can follow up with the right partner.
          </p>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <div className={styles.viewport}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.th}>Name</th>
                  <th className={styles.th}>Email</th>
                  <th className={styles.th}>Role</th>
                  <th className={styles.th}>Added</th>
                  <th className={styles.thRight}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pagedContacts.map((c) => (
                  <tr key={c.id} className={styles.tr}>
                    <td className={styles.td}>{c.name}</td>
                    <td className={styles.tdMuted}>{c.email}</td>
                    <td className={styles.td}>{c.role?.trim() ? c.role : '—'}</td>
                    <td className={styles.tdMuted}>{formatDateMedium(c.createdAt)}</td>
                    <td className={styles.tdActions}>
                      <span className={styles.actionGroup}>
                        <button
                          type="button"
                          className={styles.linkButton}
                          onClick={() => {
                            setEditingContactId(c.id);
                          }}
                        >
                          Edit
                        </button>
                        <button type="button" className={styles.dangerLink} onClick={() => void handleDelete(c.id)}>
                          Delete
                        </button>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {totalPages > 1 ? (
            <div className={styles.pagination}>
              <button
                type="button"
                className={styles.pageBtn}
                disabled={safePage <= 1}
                onClick={() => setPage(Math.max(1, safePage - 1))}
              >
                Prev
              </button>
              <span className={styles.pageLabel}>
                Page {safePage} of {totalPages}
                <span className={styles.pageLabelMuted}> ({contacts.length} total)</span>
              </span>
              <button
                type="button"
                className={styles.pageBtn}
                disabled={safePage >= totalPages}
                onClick={() => setPage(Math.min(totalPages, safePage + 1))}
              >
                Next
              </button>
            </div>
          ) : null}
        </div>
      )}

      {editingContactId ? (
        <InvestorContactEditModal
          key={editingContactId}
          contactId={editingContactId}
          isOpen
          onClose={handleCloseEdit}
        />
      ) : null}
    </div>
  );
};

export const InvestorDetailContactsAddButton = () => {
  const investorId = useAppSelector((state) => state.currentInvestor?.id ?? '');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleOpen = () => {
    if (!investorId) {
      return;
    }
    setIsModalOpen(true);
  };

  return (
    <>
      <button type="button" onClick={handleOpen} className={styles.addButton} disabled={!investorId}>
        Add contact
      </button>
      <InvestorContactCreateModal
        investorId={investorId}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

const styles = {
  panel: ``,
  mergeHint: `
    mb-3 rounded-md border border-amber-100 bg-amber-50/80 px-3 py-2 text-xs text-amber-950
  `,
  loading: `
    py-8 text-center text-sm text-gray-500
  `,
  addButton: `
    rounded-md border-none bg-blue-600 px-3 py-1.5 text-xs font-medium text-white
    transition-colors hover:bg-blue-700 cursor-pointer
    disabled:opacity-50 disabled:cursor-not-allowed
  `,
  emptyState: `
    flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-200 py-10
  `,
  emptyIcon: `
    h-8 w-8 text-gray-300
  `,
  emptyTitle: `
    text-sm font-medium text-gray-900
  `,
  emptyHint: `
    text-sm text-gray-500 text-center max-w-sm
  `,
  tableWrap: `flex min-h-0 flex-col gap-2`,
  viewport: `max-h-[min(55vh,28rem)] min-h-0 overflow-auto`,
  table: `min-w-full border-collapse text-left text-sm`,
  th: `border-b border-gray-200 py-2 pr-3 text-xs font-normal uppercase tracking-wide text-gray-500`,
  thRight: `border-b border-gray-200 py-2 text-right text-xs font-normal uppercase tracking-wide text-gray-500`,
  tr: `border-b border-gray-100`,
  td: `py-2 pr-3 align-top text-gray-900`,
  tdMuted: `py-2 pr-3 align-top text-gray-600`,
  tdActions: `
    py-2 text-right align-top
  `,
  actionGroup: `
    inline-flex flex-wrap items-center justify-end gap-x-3 gap-y-1
  `,
  linkButton: `
    text-xs font-medium text-blue-600 hover:text-blue-800
  `,
  dangerLink: `
    text-xs font-medium text-red-600 hover:text-red-800
  `,
  pagination: `flex flex-wrap items-center justify-end gap-2`,
  pageBtn: `
    px-2 py-1 text-xs text-gray-700 underline-offset-2 hover:underline
    disabled:no-underline disabled:opacity-40 disabled:cursor-not-allowed
  `,
  pageLabel: `text-xs text-gray-600`,
  pageLabelMuted: `text-gray-500`,
} as const;
