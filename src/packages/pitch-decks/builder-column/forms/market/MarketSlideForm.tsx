'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentPitchDeckActions } from '@/store/current';

export const MarketSlideForm = () => {
  const dispatch = useAppDispatch();
  const market = useAppSelector((state) => state.currentPitchDeck?.slides.market);

  const updateField = (field: string, value: string) => {
    dispatch(
      CurrentPitchDeckActions.updateCurrentPitchDeckSlideField({
        slideKey: 'market',
        field,
        value,
      })
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.field}>
        <label htmlFor="market-tam" className={styles.label}>
          TAM
        </label>
        <input
          id="market-tam"
          value={market?.tam ?? ''}
          onChange={(event) => updateField('tam', event.target.value)}
          className={styles.input}
          placeholder="$10B global market"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="market-sam" className={styles.label}>
          SAM
        </label>
        <input
          id="market-sam"
          value={market?.sam ?? ''}
          onChange={(event) => updateField('sam', event.target.value)}
          className={styles.input}
          placeholder="$1.5B serviceable segment"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="market-som" className={styles.label}>
          SOM
        </label>
        <input
          id="market-som"
          value={market?.som ?? ''}
          onChange={(event) => updateField('som', event.target.value)}
          className={styles.input}
          placeholder="$120M initial obtainable market"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="market-notes" className={styles.label}>
          Notes
        </label>
        <textarea
          id="market-notes"
          rows={3}
          value={market?.notes ?? ''}
          onChange={(event) => updateField('notes', event.target.value)}
          className={styles.textarea}
          placeholder="Brief assumptions or segmentation logic."
        />
      </div>
    </div>
  );
};

const styles = {
  container: `
    flex flex-col gap-4
  `,
  field: `
    flex flex-col gap-1
  `,
  label: `
    text-sm font-medium text-gray-700
  `,
  input: `
    rounded-md border border-gray-300 px-3 py-2 text-sm
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
  textarea: `
    rounded-md border border-gray-300 px-3 py-2 text-sm resize-y
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
};
