'use client';

import { useAppSelector } from '@/store';

export const SolutionSlidePreview = () => {
  const solution = useAppSelector((state) => state.currentPitchDeck?.slides.solution);

  return (
    <div className={styles.frame}>
      <div className={styles.slide}>
        <p className={styles.kicker}>Solution</p>
        <h3 className={styles.headline}>
          {solution?.summaryHeadline?.trim() ||
            'Simple solution statement that inverts the problem.'}
        </h3>

        <div className={styles.grid}>
          <div className={styles.card}>
            <p className={styles.label}>Form factor</p>
            <p className={styles.value}>
              {solution?.formFactor?.trim() || 'What is it? (app, AI, platform, device)'}
            </p>
          </div>
          <div className={styles.card}>
            <p className={styles.label}>Differentiator</p>
            <p className={styles.value}>
              {solution?.differentiator?.trim() || 'How is it different?'}
            </p>
          </div>
          <div className={styles.card}>
            <p className={styles.label}>Final result</p>
            <p className={styles.value}>
              {solution?.finalResult?.trim() || 'What measurable result do users get?'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  frame: `
    rounded-lg border border-gray-200 bg-gray-50 p-3
  `,
  slide: `
    h-72 md:h-80 rounded-md border border-gray-200 bg-white p-6
    flex flex-col
  `,
  kicker: `
    text-xs font-semibold uppercase tracking-wide text-orange-600
  `,
  headline: `
    mt-2 text-xl font-semibold text-gray-900
  `,
  grid: `
    mt-5 grid grid-cols-1 gap-3
    md:grid-cols-3
  `,
  card: `
    rounded-md border border-blue-100 bg-blue-50 p-3
  `,
  label: `
    text-[11px] font-medium uppercase tracking-wide text-blue-600
  `,
  value: `
    mt-1 text-sm text-gray-800
  `,
};
