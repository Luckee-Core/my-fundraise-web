'use client';

import { useAppSelector } from '@/store';

export const MarketSlidePreview = () => {
  const market = useAppSelector((state) => state.currentPitchDeck?.slides.market);

  return (
    <div className={styles.frame}>
      <div className={styles.slide}>
        <p className={styles.kicker}>Market</p>
        <h3 className={styles.headline}>Market opportunity and initial wedge</h3>
        <div className={styles.grid}>
          <div className={styles.metricCard}>
            <p className={styles.metricLabel}>TAM</p>
            <p className={styles.metricValue}>{market?.tam?.trim() || '$--'}</p>
          </div>
          <div className={styles.metricCard}>
            <p className={styles.metricLabel}>SAM</p>
            <p className={styles.metricValue}>{market?.sam?.trim() || '$--'}</p>
          </div>
          <div className={styles.metricCard}>
            <p className={styles.metricLabel}>SOM</p>
            <p className={styles.metricValue}>{market?.som?.trim() || '$--'}</p>
          </div>
        </div>
        <p className={styles.notes}>
          {market?.notes?.trim() || 'Add one concise sentence about assumptions and segmentation.'}
        </p>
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
    mt-5 grid grid-cols-3 gap-3
  `,
  metricCard: `
    rounded-md border border-gray-200 bg-gray-50 p-3
  `,
  metricLabel: `
    text-[11px] font-medium uppercase tracking-wide text-gray-500
  `,
  metricValue: `
    mt-1 text-lg font-semibold text-gray-900
  `,
  notes: `
    mt-4 text-sm text-gray-600
  `,
};
