'use client';

import { LuckeeMark } from '../_shared/luckee-mark';

/** Deck E slide 7 (Go to market). Founder-led Philly installs. Copy: slide-intros.md §7. */
const PitchDeckIntroDeckEOnPremGoToMarket = () => {
  return (
    <div className={styles.root}>
      <p className={styles.slideTag}>Go to market</p>
      <main className={styles.main}>
        <div className={styles.stack}>
          <h1 className={styles.headline}>
            Founder-led installs in Philadelphia. Premier service for everyday businesses and households.
          </h1>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <span className={styles.bullet} aria-hidden>
                ·
              </span>
              <span>
                <span className={styles.emphasis}>Matt / Luckee is the installer</span> — scoping, hardware, module
                configuration, and handoff.
              </span>
            </li>
            <li className={styles.listItem}>
              <span className={styles.bullet} aria-hidden>
                ·
              </span>
              <span>
                Start with Greater Philadelphia shops and suburban households in the{' '}
                <span className={styles.orange}>$200k–$1M</span> band.
              </span>
            </li>
            <li className={styles.listItem}>
              <span className={styles.bullet} aria-hidden>
                ·
              </span>
              <span>
                Open-source studios prove the module menu; Pro Cloud and on-prem installs monetize the same stack.
              </span>
            </li>
          </ul>
        </div>
      </main>
      <div className={styles.branding} aria-hidden>
        <LuckeeMark className={styles.mark} />
      </div>
    </div>
  );
};

export default PitchDeckIntroDeckEOnPremGoToMarket;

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
    m-0 max-w-[1100px] text-balance text-[38px] font-semibold leading-[1.2] tracking-[-0.02em] text-gray-900
  `,
  emphasis: `
    font-semibold text-gray-950
  `,
  orange: `
    font-semibold text-[#FF7C1E]
  `,
  list: `
    m-0 flex max-w-[1100px] list-none flex-col gap-5 p-0
  `,
  listItem: `
    flex gap-4 text-[28px] font-normal leading-[1.45] tracking-[-0.01em] text-gray-800
  `,
  bullet: `
    mt-1 shrink-0 text-[28px] font-bold leading-none text-[#FF7C1E]
  `,
  branding: `
    pointer-events-none absolute bottom-10 right-10 z-10
  `,
  mark: `
    h-14 w-auto shrink-0
  `,
};
