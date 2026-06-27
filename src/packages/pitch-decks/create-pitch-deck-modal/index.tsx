'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import { createPitchDeckThunk } from '@/store/thunks';
import type { PitchDeckType } from '@/model/pitch-deck';
import { PITCH_DECK_DETAIL_PAGE_PATH } from '@/config/routes';

export const CreatePitchDeckModal = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pitchDeckBuilder = useAppSelector((state) => state.pitchDeckBuilder);
  const [name, setName] = useState('');
  const [deckType, setDeckType] = useState<PitchDeckType>('intro_screener');

  if (!pitchDeckBuilder.isCreateModalOpen) return null;

  const handleClose = () => {
    dispatch(PitchDeckBuilderActions.closeCreateModal());
  };

  const handleCreate = async () => {
    const status = await dispatch(
      createPitchDeckThunk({
        name,
        deckType,
      }),
    );
    if (status === 200) {
      setName('');
      setDeckType('intro_screener');
      router.push(PITCH_DECK_DETAIL_PAGE_PATH);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3 className={styles.title}>Create pitch deck</h3>
        <p className={styles.description}>Choose the deck type first, then we create version 1 with 12 slides.</p>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="deck-name">
            Deck name
          </label>
          <input
            id="deck-name"
            className={styles.input}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Luckee Seed Intro Deck"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="deck-type">
            Deck type
          </label>
          <select
            id="deck-type"
            className={styles.input}
            value={deckType}
            onChange={(event) => setDeckType(event.target.value as PitchDeckType)}
          >
            <option value="intro_screener">Intro Screener</option>
            <option value="investor_deep_dive">Investor Deep Dive</option>
          </select>
        </div>

        {pitchDeckBuilder.errorMessage ? (
          <p className={styles.error}>{pitchDeckBuilder.errorMessage}</p>
        ) : null}

        <div className={styles.actions}>
          <button type="button" onClick={handleClose} className={styles.secondaryButton}>
            Cancel
          </button>
          <button
            type="button"
            onClick={() => void handleCreate()}
            className={styles.primaryButton}
            disabled={pitchDeckBuilder.isSaving}
          >
            {pitchDeckBuilder.isSaving ? 'Creating...' : 'Create pitch deck'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: `fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4`,
  modal: `w-full max-w-md rounded-lg border border-gray-200 bg-white p-5`,
  title: `text-lg font-semibold text-gray-900`,
  description: `mt-1 text-sm text-gray-600`,
  field: `mt-4 flex flex-col gap-1`,
  label: `text-xs font-medium text-gray-700`,
  input: `
    rounded-md border border-gray-300 px-3 py-2 text-sm
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
  error: `mt-3 text-xs text-red-600`,
  actions: `mt-5 flex justify-end gap-2`,
  primaryButton: `
    rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white
    hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60
  `,
  secondaryButton: `
    rounded-md border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50
  `,
} as const;
