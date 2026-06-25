'use client';

import { useAppSelector } from '@/store';

export const AskSlidePreview = () => {
  const ask = useAppSelector((state) => state.currentPitchDeck?.slides.ask);

  const headline =
    ask?.amount && ask?.inflectionPoint && ask?.timeFrame
      ? `We're raising ${ask.amount} to ${ask.inflectionPoint} ${ask.timeFrame}.`
      : `We're raising [amount] to [inflection point] within [time frame].`;

  return (
    <div className={styles.frame}>
      <div className={styles.slide}>
        <p className={styles.kicker}>Ask</p>
        <h3 className={styles.headline}>{headline}</h3>
        <div className={styles.card}>
          <p className={styles.label}>Use of funds</p>
          <p className={styles.value}>
            {ask?.useOfFunds?.trim() || 'High-level use of funds goes here.'}
          </p>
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
  card: `
    mt-5 rounded-md border border-gray-200 bg-gray-50 p-4
  `,
  label: `
    text-[11px] font-medium uppercase tracking-wide text-gray-500
  `,
  value: `
    mt-1 text-sm text-gray-800 whitespace-pre-wrap
  `,
};
