'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentPitchDeckActions } from '@/store/current';

export const AskSlideForm = () => {
  const dispatch = useAppDispatch();
  const ask = useAppSelector((state) => state.currentPitchDeck?.slides.ask);

  const updateField = (field: string, value: string) => {
    dispatch(
      CurrentPitchDeckActions.updateCurrentPitchDeckSlideField({
        slideKey: 'ask',
        field,
        value,
      })
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.field}>
        <label htmlFor="ask-amount" className={styles.label}>
          Amount
        </label>
        <input
          id="ask-amount"
          value={ask?.amount ?? ''}
          onChange={(event) => updateField('amount', event.target.value)}
          className={styles.input}
          placeholder="$250,000"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="ask-inflection" className={styles.label}>
          Inflection point
        </label>
        <input
          id="ask-inflection"
          value={ask?.inflectionPoint ?? ''}
          onChange={(event) => updateField('inflectionPoint', event.target.value)}
          className={styles.input}
          placeholder="secure first paid customers"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="ask-timeframe" className={styles.label}>
          Time frame
        </label>
        <input
          id="ask-timeframe"
          value={ask?.timeFrame ?? ''}
          onChange={(event) => updateField('timeFrame', event.target.value)}
          className={styles.input}
          placeholder="within 6 months"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="ask-funds" className={styles.label}>
          Use of funds
        </label>
        <textarea
          id="ask-funds"
          rows={4}
          value={ask?.useOfFunds ?? ''}
          onChange={(event) => updateField('useOfFunds', event.target.value)}
          className={styles.textarea}
          placeholder="Product, distribution, and AI credits..."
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
