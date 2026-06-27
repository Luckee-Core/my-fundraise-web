'use client';

import { LuckeeMark } from '../_shared/luckee-mark';

/**
 * Deck E slide 1 (Cover). Slate frame, orange kicker, tagline, luckeeapp.com footer.
 * Copy: slide-intros.md §1. Visual parity with deck-d cover layout.
 */
const PitchDeckIntroDeckEOnPremCover = () => {
  return (
    <div className={styles.root}>
      <div className={styles.missionBand}>
        <p className={styles.kicker}>On-premise AI infrastructure</p>
        <div className={styles.mission}>
          <p className={styles.missionLead}>Your data. Your workflows. Your brain.</p>
        </div>
      </div>
      <div className={styles.footerStrip}>
        <a className={styles.footerLink} href="https://luckeeapp.com" target="_blank" rel="noreferrer">
          luckeeapp.com
        </a>
      </div>
      <div className={styles.branding} aria-hidden>
        <LuckeeMark className={styles.mark} />
      </div>
    </div>
  );
};

export default PitchDeckIntroDeckEOnPremCover;

const styles = {
  root: `
    relative mx-auto flex h-full min-h-0 w-full max-w-[1920px] flex-col overflow-hidden
    aspect-video bg-slate-950
  `,
  missionBand: `
    flex min-h-0 flex-1 flex-col justify-center px-20 pb-40 pt-28 text-left
  `,
  kicker: `
    mb-8 text-[15px] font-medium uppercase tracking-[0.22em] text-[#FF7C1E]
  `,
  mission: `
    flex max-w-[1280px] flex-col gap-6
  `,
  missionLead: `
    m-0 max-w-[1280px] text-balance text-[52px] font-semibold leading-[1.12] tracking-[-0.02em] text-zinc-50
  `,
  footerStrip: `
    pointer-events-auto absolute inset-x-0 bottom-0 z-[15] flex w-full flex-row flex-nowrap items-center
    justify-start px-20 py-10
  `,
  footerLink: `
    shrink-0 text-left text-[22px] font-semibold leading-none text-[#FF7C1E] underline-offset-[6px] hover:underline
  `,
  branding: `
    pointer-events-none absolute bottom-10 right-10 z-20
  `,
  mark: `
    h-14 w-auto shrink-0
  `,
};
