'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentPitchDeckActions } from '@/store/current';

const TAGLINE_WORD_MIN = 6;
const TAGLINE_WORD_MAX = 12;

const getWordCount = (value: string): number =>
  value
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

export const CoverSlideForm = () => {
  const dispatch = useAppDispatch();
  const cover = useAppSelector((state) => state.currentPitchDeck?.slides.cover);

  const updateField = (field: string, value: string) => {
    dispatch(
      CurrentPitchDeckActions.updateCurrentPitchDeckSlideField({
        slideKey: 'cover',
        field,
        value,
      })
    );
  };

  const wordCount = getWordCount(cover?.tagline ?? '');
  const taglineInRange =
    !cover?.tagline?.trim() ||
    (wordCount >= TAGLINE_WORD_MIN && wordCount <= TAGLINE_WORD_MAX);

  return (
    <div className={styles.container}>
      <div className={styles.field}>
        <label htmlFor="cover-company" className={styles.label}>
          Company / product name
        </label>
        <input
          id="cover-company"
          type="text"
          value={cover?.companyName ?? ''}
          onChange={(event) => updateField('companyName', event.target.value)}
          placeholder="e.g. Luckee"
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="cover-tagline" className={styles.label}>
          Tagline (8-10 words)
        </label>
        <input
          id="cover-tagline"
          type="text"
          value={cover?.tagline ?? ''}
          onChange={(event) => updateField('tagline', event.target.value)}
          placeholder="e.g. Operating system for founders to build and scale"
          className={styles.input}
        />
        {cover?.tagline?.trim() ? (
          <p className={taglineInRange ? styles.wordCountOk : styles.wordCountWarning}>
            {wordCount} words (aim for 8-10)
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="cover-purpose" className={styles.label}>
          Purpose statement (optional)
        </label>
        <textarea
          id="cover-purpose"
          rows={2}
          value={cover?.purposeStatement ?? ''}
          onChange={(event) => updateField('purposeStatement', event.target.value)}
          className={styles.textarea}
          placeholder="Optional expanded purpose statement"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="cover-contact" className={styles.label}>
          Contact (optional)
        </label>
        <input
          id="cover-contact"
          type="text"
          value={cover?.contact ?? ''}
          onChange={(event) => updateField('contact', event.target.value)}
          className={styles.input}
          placeholder="email@company.com"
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
  wordCountOk: `
    text-xs text-gray-500
  `,
  wordCountWarning: `
    text-xs text-amber-600
  `,
};
