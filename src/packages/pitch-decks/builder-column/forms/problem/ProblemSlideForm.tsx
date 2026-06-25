'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentPitchDeckActions } from '@/store/current';

export const ProblemSlideForm = () => {
  const dispatch = useAppDispatch();
  const problem = useAppSelector((state) => state.currentPitchDeck?.slides.problem);

  const updateField = (field: string, value: string) => {
    dispatch(
      CurrentPitchDeckActions.updateCurrentPitchDeckSlideField({
        slideKey: 'problem',
        field,
        value,
      })
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.field}>
        <label htmlFor="problem-headline" className={styles.label}>
          Summary headline sentence
        </label>
        <textarea
          id="problem-headline"
          rows={4}
          value={problem?.summaryHeadline ?? ''}
          onChange={(event) => updateField('summaryHeadline', event.target.value)}
          className={styles.textarea}
          placeholder="Simple, stark statement with size/scope/severity"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="problem-size" className={styles.label}>
          Who has the problem / how many
        </label>
        <input
          id="problem-size"
          value={problem?.whoHasProblem ?? ''}
          onChange={(event) => updateField('whoHasProblem', event.target.value)}
          className={styles.input}
          placeholder="e.g. 1.5M coffee shops"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="problem-scope" className={styles.label}>
          Why the problem exists
        </label>
        <textarea
          id="problem-scope"
          rows={2}
          value={problem?.whyProblemExists ?? ''}
          onChange={(event) => updateField('whyProblemExists', event.target.value)}
          className={styles.textarea}
          placeholder="Explain current friction and constraints"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="problem-severity" className={styles.label}>
          Cost if unsolved
        </label>
        <input
          id="problem-severity"
          value={problem?.severityCost ?? ''}
          onChange={(event) => updateField('severityCost', event.target.value)}
          className={styles.input}
          placeholder="e.g. $24.3B annual losses"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="problem-bullets" className={styles.label}>
          Optional bullets
        </label>
        <textarea
          id="problem-bullets"
          rows={3}
          value={problem?.optionalBullets ?? ''}
          onChange={(event) => updateField('optionalBullets', event.target.value)}
          className={styles.textarea}
          placeholder="Only if they add value beyond the headline"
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
