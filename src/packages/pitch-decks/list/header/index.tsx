'use client';

import { useAppDispatch } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';

export const PitchDecksListHeader = () => {
  const dispatch = useAppDispatch();

  return (
    <div className={styles.row}>
      <div>
        <h1 className={styles.title}>Pitch Decks</h1>
        <p className={styles.subtitle}>Build intro screeners and investor decks slide by slide.</p>
      </div>
      <button
        type="button"
        className={styles.primaryButton}
        onClick={() => dispatch(PitchDeckBuilderActions.openCreateModal())}
      >
        Create pitch deck
      </button>
    </div>
  );
};

const styles = {
  row: `
    mb-4 flex flex-col gap-3 px-4 pt-4 sm:flex-row sm:items-start sm:justify-between
  `,
  title: `
    text-xl font-semibold text-gray-900
  `,
  subtitle: `
    mt-1 text-sm text-gray-600
  `,
  primaryButton: `
    shrink-0 rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white
    transition-colors hover:bg-orange-700
  `,
};
