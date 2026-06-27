'use client';

import { LuckeeMark } from '../_shared/luckee-mark';

/** Deck E slide 6 (Business model). Install + maintenance | Pro Cloud. Copy: slide-intros.md §6. */
const PitchDeckIntroDeckEOnPremBusinessModel = () => {
  return (
    <div className={styles.root}>
      <p className={styles.slideTag}>Business model</p>
      <main className={styles.main}>
        <div className={styles.stack}>
          <h1 className={styles.headline}>Two revenue streams. One module menu.</h1>
          <div className={styles.streams}>
            <div className={styles.streamCard}>
              <p className={styles.streamLabel}>Stream 1</p>
              <p className={styles.streamBody}>
                <span className={styles.emphasis}>Installation + maintenance</span> — hardware, Luckee modules on your
                LAN, ongoing support contract.
              </p>
            </div>
            <div className={styles.streamCard}>
              <p className={styles.streamLabel}>Stream 2</p>
              <p className={styles.streamBody}>
                <span className={styles.emphasis}>Pro Cloud</span> — same modules, hosted by Luckee.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className={styles.branding} aria-hidden>
        <LuckeeMark className={styles.mark} />
      </div>
    </div>
  );
};

export default PitchDeckIntroDeckEOnPremBusinessModel;

const styles = {
  root: `
    relative mx-auto flex h-full min-h-0 w-full max-w-[1920px] flex-col overflow-hidden
    aspect-video bg-white
  `,
  slideTag: `
    pointer-events-none absolute left-10 top-8 z-20 text-[16px] font-medium uppercase tracking-[0.2em] text-gray-500
  `,
  main: `
    mx-auto flex min-h-0 w-full max-w-[1400px] flex-1 flex-col justify-center px-20 pb-24 pt-28 text-left
  `,
  stack: `
    flex w-full max-w-[1200px] flex-col gap-8
  `,
  headline: `
    m-0 max-w-[1100px] text-balance text-[40px] font-semibold leading-[1.18] tracking-[-0.02em] text-gray-900
  `,
  emphasis: `
    font-semibold text-gray-950
  `,
  streams: `
    grid w-full max-w-[1100px] grid-cols-2 gap-8
  `,
  streamCard: `
    flex min-h-[180px] flex-col justify-start rounded-2xl border border-solid border-gray-200
    border-l-[4px] border-l-[#FF7C1E] bg-zinc-50 px-8 py-8
  `,
  streamLabel: `
    m-0 mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#FF7C1E]
  `,
  streamBody: `
    m-0 text-[24px] font-normal leading-[1.45] tracking-[-0.01em] text-gray-700
  `,
  branding: `
    pointer-events-none absolute bottom-10 right-10 z-10
  `,
  mark: `
    h-14 w-auto shrink-0
  `,
};
