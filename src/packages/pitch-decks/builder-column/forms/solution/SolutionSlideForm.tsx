'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentPitchDeckActions } from '@/store/current';

export const SolutionSlideForm = () => {
  const dispatch = useAppDispatch();
  const solution = useAppSelector((state) => state.currentPitchDeck?.slides.solution);

  const updateField = (field: string, value: string) => {
    dispatch(
      CurrentPitchDeckActions.updateCurrentPitchDeckSlideField({
        slideKey: 'solution',
        field,
        value,
      })
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.field}>
        <label htmlFor="solution-headline" className={styles.label}>
          Summary headline sentence
        </label>
        <textarea
          id="solution-headline"
          rows={4}
          value={solution?.summaryHeadline ?? ''}
          onChange={(event) => updateField('summaryHeadline', event.target.value)}
          className={styles.textarea}
          placeholder="Directly invert the problem"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="solution-form-factor" className={styles.label}>
          Form factor
        </label>
        <input
          id="solution-form-factor"
          value={solution?.formFactor ?? ''}
          onChange={(event) => updateField('formFactor', event.target.value)}
          className={styles.input}
          placeholder="e.g. AI agent / platform / app"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="solution-differentiator" className={styles.label}>
          Differentiator
        </label>
        <textarea
          id="solution-differentiator"
          rows={2}
          value={solution?.differentiator ?? ''}
          onChange={(event) => updateField('differentiator', event.target.value)}
          className={styles.textarea}
          placeholder="Why this solution is different"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="solution-result" className={styles.label}>
          Final result (3rd person)
        </label>
        <input
          id="solution-result"
          value={solution?.finalResult ?? ''}
          onChange={(event) => updateField('finalResult', event.target.value)}
          className={styles.input}
          placeholder="e.g. Users cut costs by 41%"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="solution-bullets" className={styles.label}>
          Optional bullets
        </label>
        <textarea
          id="solution-bullets"
          rows={3}
          value={solution?.optionalBullets ?? ''}
          onChange={(event) => updateField('optionalBullets', event.target.value)}
          className={styles.textarea}
          placeholder="Only if needed"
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
