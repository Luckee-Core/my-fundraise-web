'use client';

import { useAppSelector } from '@/store';

export const ProblemSlidePreview = () => {
  const problem = useAppSelector((state) => state.currentPitchDeck?.slides.problem);

  return (
    <div className={styles.frame}>
      <div className={styles.slide}>
        <p className={styles.kicker}>Problem</p>
        <h3 className={styles.headline}>
          {problem?.summaryHeadline?.trim() ||
            'Clear, stark problem statement with size, scope, and severity.'}
        </h3>
        <div className={styles.metrics}>
          <div className={styles.metric}>
            <p className={styles.metricLabel}>Who / How many</p>
            <p className={styles.metricValue}>
              {problem?.whoHasProblem?.trim() || 'Who has this problem?'}
            </p>
          </div>
          <div className={styles.metric}>
            <p className={styles.metricLabel}>Why it exists</p>
            <p className={styles.metricValue}>
              {problem?.whyProblemExists?.trim() || 'Why does this problem persist?'}
            </p>
          </div>
          <div className={styles.metric}>
            <p className={styles.metricLabel}>Cost if unsolved</p>
            <p className={styles.metricValue}>
              {problem?.severityCost?.trim() || 'What is the annual loss/cost?'}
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
  metrics: `
    mt-5 grid grid-cols-1 gap-3
    md:grid-cols-3
  `,
  metric: `
    rounded-md border border-gray-200 bg-gray-50 p-3
  `,
  metricLabel: `
    text-[11px] font-medium uppercase tracking-wide text-gray-500
  `,
  metricValue: `
    mt-1 text-sm text-gray-800
  `,
};
