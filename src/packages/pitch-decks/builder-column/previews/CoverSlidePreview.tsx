'use client';

import { useAppSelector } from '@/store';

export const CoverSlidePreview = () => {
  const cover = useAppSelector((state) => state.currentPitchDeck?.slides.cover);

  return (
    <div className={styles.frame}>
      <div className={styles.slide}>
        <div className={styles.logo}>L</div>
        <h3 className={styles.company}>
          {cover?.companyName?.trim() || 'Your Company Name'}
        </h3>
        <p className={styles.tagline}>
          {cover?.tagline?.trim() || 'Simple 8-10 word startup description goes here.'}
        </p>
        {cover?.purposeStatement?.trim() ? (
          <p className={styles.purpose}>{cover.purposeStatement}</p>
        ) : null}
        {cover?.contact?.trim() ? (
          <p className={styles.contact}>{cover.contact}</p>
        ) : null}
      </div>
    </div>
  );
};

const styles = {
  frame: `
    rounded-lg border border-gray-200 bg-gray-50 p-3
  `,
  slide: `
    h-72 md:h-80 rounded-md border border-gray-200 bg-white
    flex flex-col items-center justify-center px-10 text-center
  `,
  logo: `
    mb-5 flex h-10 w-10 items-center justify-center rounded-md
    bg-[#FF7C1E] text-sm font-bold text-white
  `,
  company: `
    text-2xl font-semibold text-gray-900
  `,
  tagline: `
    mt-3 max-w-xl text-base text-gray-700
  `,
  purpose: `
    mt-3 max-w-xl text-sm text-gray-500
  `,
  contact: `
    mt-5 text-xs text-gray-500
  `,
};
