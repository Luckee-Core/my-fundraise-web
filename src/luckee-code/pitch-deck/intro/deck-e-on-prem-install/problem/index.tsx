'use client';

import { LuckeeMark } from '../_shared/luckee-mark';

/**
 * Deck E slide 2 (Opportunity; folder `problem`). Gap-only — no Luckee product names on-slide.
 * Copy: slide-intros.md §2.
 */
const PitchDeckIntroDeckEOnPremOpportunity = () => {
  return (
    <div className={styles.root}>
      <p className={styles.slideTag}>Opportunity</p>
      <main className={styles.main}>
        <div className={styles.stack}>
          <h1 className={styles.headline}>
            GPU boxes never really stop inferencing;
            <br />
            everyday people need AI on a schedule and a short list of what to do next.
          </h1>
          <p className={styles.subhead}>Your network. Your privacy.</p>
        </div>
      </main>
      <div className={styles.branding} aria-hidden>
        <LuckeeMark className={styles.mark} />
      </div>
    </div>
  );
};

export default PitchDeckIntroDeckEOnPremOpportunity;

const styles = {
  root: `
    relative mx-auto flex h-full min-h-0 w-full max-w-[1920px] flex-col overflow-hidden
    aspect-video bg-white
  `,
  slideTag: `
    pointer-events-none absolute left-10 top-8 z-20 text-[16px] font-medium uppercase tracking-[0.2em] text-gray-500
  `,
  main: `
    flex min-h-0 w-full flex-1 flex-col justify-center px-20 pb-24 pt-28 text-left
  `,
  stack: `
    flex w-full max-w-[1280px] flex-col gap-8
  `,
  headline: `
    m-0 text-balance text-[52px] font-semibold leading-[1.12] tracking-[-0.02em] text-gray-900
  `,
  subhead: `
    m-0 text-[30px] font-medium leading-[1.2] tracking-[-0.015em] text-gray-700
  `,
  branding: `
    pointer-events-none absolute bottom-10 right-10 z-10
  `,
  mark: `
    h-14 w-auto shrink-0
  `,
};
