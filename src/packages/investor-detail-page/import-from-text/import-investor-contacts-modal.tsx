'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { postExtractInvestorContacts } from '@/api';
import type { InvestorContactExtractionRow } from '@/api/investors';
import { useAppDispatch, useAppSelector } from '@/store';
import { createInvestorContactThunk } from '@/store/thunks/investor-contacts';
import { getWorkspaceUserId } from '@/utils/auth';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export const ImportInvestorContactsModal = (props: Props) => {
  const { isOpen, onClose } = props;
  const dispatch = useAppDispatch();
  const investor = useAppSelector((state) => state.currentInvestor);
  const userId = getWorkspaceUserId();

  const [text, setText] = useState('');
  const [preview, setPreview] = useState<InvestorContactExtractionRow[] | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isApplying, setIsApplying] = useState(false);

  if (!isOpen) {
    return null;
  }

  const investorId = investor?.id ?? '';

  const handleExtract = async () => {
    const blob = text.trim();
    if (!blob || !investorId || !userId) {
      toast.error('Paste some text and ensure you are signed in.');
      return;
    }
    setIsExtracting(true);
    setPreview(null);
    const res = await postExtractInvestorContacts({ investorId, userId, textBlob: blob });
    setIsExtracting(false);
    if (!res.success || !res.data) {
      toast.error(res.error ?? 'Extraction failed');
      return;
    }
    const rows = res.data.extraction.contacts;
    setPreview(rows.length ? rows : null);
    if (!rows.length) {
      toast.message('No contacts found in the text.');
    } else {
      toast.success('Contacts extracted — review and apply.');
    }
  };

  const handleApply = async () => {
    if (!investorId || !preview?.length) {
      return;
    }
    setIsApplying(true);
    let ok = 0;
    for (const row of preview) {
      const status = await dispatch(
        createInvestorContactThunk({
          investorId,
          name: row.name,
          email: row.email,
          role: row.role,
        })
      );
      if (status === 200) {
        ok += 1;
      }
    }
    setIsApplying(false);
    if (ok === 0) {
      toast.error('No contacts were created (duplicates or validation errors).');
      return;
    }
    toast.success(`Created ${ok} contact(s).`);
    setText('');
    setPreview(null);
    onClose();
  };

  return (
    <div
      className={styles.modalOverlay}
      role="presentation"
      onClick={() => {
        if (!isExtracting && !isApplying) {
          onClose();
        }
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h3 className={styles.modalTitle}>Import contacts from text</h3>
        <p className={styles.modalDescription}>
          Paste signatures, a team list, or spreadsheet text. We extract people with emails. Each run is logged as a
          separate three-table AI ledger on the server.
        </p>
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          placeholder="Paste contacts here…"
          rows={10}
          className={styles.modalTextarea}
          disabled={isExtracting}
        />
        {preview && preview.length > 0 ? (
          <div className={styles.preview}>
            <p className={styles.previewTitle}>Preview ({preview.length})</p>
            <ul className={styles.previewList}>
              {preview.map((c, idx) => (
                <li key={`${c.email}-${idx}`} className={styles.previewItem}>
                  <span className={styles.previewName}>{c.name}</span>
                  <span className={styles.previewMeta}>{c.email}</span>
                  {c.role ? <span className={styles.previewRole}>{c.role}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className={styles.modalActions}>
          <button type="button" className={styles.modalCancelButton} onClick={onClose} disabled={isExtracting}>
            Close
          </button>
          {!preview ? (
            <button
              type="button"
              className={styles.modalSubmitButton}
              disabled={isExtracting || !text.trim()}
              onClick={() => void handleExtract()}
            >
              {isExtracting ? 'Extracting…' : 'Extract with AI'}
            </button>
          ) : (
            <button
              type="button"
              className={styles.modalSubmitButton}
              disabled={isApplying || !preview.length}
              onClick={() => void handleApply()}
            >
              {isApplying ? 'Creating…' : 'Create contacts'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  modalOverlay: `fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4`,
  modal: `bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto`,
  modalTitle: `text-lg font-semibold text-gray-900 px-6 pt-6 pb-2`,
  modalDescription: `text-sm text-gray-600 px-6 pb-4`,
  modalTextarea: `
    mx-6 w-[calc(100%-3rem)] px-3 py-2 border border-gray-300 rounded text-sm resize-none font-mono
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
  `,
  preview: `mx-6 mb-4 rounded border border-gray-200 bg-gray-50 p-3`,
  previewTitle: `text-xs font-semibold uppercase tracking-wide text-gray-600 mb-2`,
  previewList: `space-y-2 max-h-48 overflow-y-auto`,
  previewItem: `flex flex-col rounded border border-gray-100 bg-white px-2 py-2 text-sm`,
  previewName: `font-medium text-gray-900`,
  previewMeta: `text-xs text-gray-600`,
  previewRole: `text-xs text-gray-500`,
  modalActions: `
    flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200
  `,
  modalCancelButton: `
    px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded
    hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
    disabled:opacity-50 disabled:cursor-not-allowed
  `,
  modalSubmitButton: `
    px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded
    hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
    disabled:bg-gray-300 disabled:cursor-not-allowed
  `,
};
