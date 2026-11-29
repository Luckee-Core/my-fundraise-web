'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector, useAppStore } from '@/store';
import { InvestorBuilderActions } from '@/store/builders';
import {
  createInvestorThunk,
  loadInvestorDetailThunk,
  setCurrentInvestorThunk,
} from '@/store/thunks/investors';
import { INVESTOR_DETAIL_PAGE_PATH } from '@/config/routes';

export const AddInvestorModal = () => {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const router = useRouter();
  const investorBuilder = useAppSelector((state) => state.investorBuilder);
  const { isAddInvestorModalOpen: isOpen } = investorBuilder;
  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');
  const [thesisNotes, setThesisNotes] = useState('');
  const [stageFocus, setStageFocus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    dispatch(InvestorBuilderActions.setAddInvestorModalOpen(false));
    setName('');
    setWebsite('');
    setThesisNotes('');
    setStageFocus('');
    setIsSubmitting(false);
  };

  const handleSubmit = async () => {
    const trimmedName = name.trim();
    if (!trimmedName || isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    const status = await dispatch(
      createInvestorThunk({
        name: trimmedName,
        website: website.trim() || null,
        thesisNotes: thesisNotes.trim() || null,
        stageFocus: stageFocus.trim() || null,
      })
    );
    setIsSubmitting(false);
    if (status !== 200) {
      return;
    }
    const createdId = store.getState().investorBuilder.lastCreatedInvestorId;
    handleClose();
    if (createdId) {
      void dispatch(setCurrentInvestorThunk(createdId));
      void dispatch(loadInvestorDetailThunk(createdId));
      router.push(INVESTOR_DETAIL_PAGE_PATH);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className={styles.overlay} role="presentation" onClick={handleClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-investor-title"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h2 id="add-investor-title" className={styles.modalTitle}>
          Add investor
        </h2>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="inv-name">
            Name
          </label>
          <input
            id="inv-name"
            className={styles.input}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="inv-website">
            Website
          </label>
          <input
            id="inv-website"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="https://…"
            className={styles.input}
            value={website}
            onChange={(e) => {
              setWebsite(e.target.value);
            }}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="inv-stage">
            Stage focus
          </label>
          <input
            id="inv-stage"
            className={styles.input}
            value={stageFocus}
            onChange={(e) => {
              setStageFocus(e.target.value);
            }}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="inv-thesis">
            Thesis notes
          </label>
          <textarea
            id="inv-thesis"
            className={styles.textarea}
            rows={4}
            value={thesisNotes}
            onChange={(e) => {
              setThesisNotes(e.target.value);
            }}
          />
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.secondaryButton} onClick={handleClose}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            disabled={!name.trim() || isSubmitting}
            onClick={() => {
              void handleSubmit();
            }}
          >
            {isSubmitting ? 'Saving…' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: `
    fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4
  `,
  modal: `
    w-full max-w-lg rounded-lg border border-gray-200 bg-white p-6 shadow-lg
  `,
  modalTitle: `
    text-lg font-semibold text-gray-900
  `,
  field: `
    mt-4 flex flex-col gap-1
  `,
  label: `
    text-xs font-medium text-gray-600
  `,
  input: `
    rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
  textarea: `
    rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
  actions: `
    mt-6 flex justify-end gap-2
  `,
  secondaryButton: `
    rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700
    hover:bg-gray-50
  `,
  primaryButton: `
    rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white
    hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50
  `,
};
