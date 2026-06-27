'use client';

import { LuckeeMark } from '../_shared/luckee-mark';

/** Deck E slide 5 (Ask). Copy: slide-intros.md §10. */
const PitchDeckIntroDeckEOnPremAsk = () => {
  return (
    <div className={styles.root}>
      <p className={styles.slideTag}>Ask</p>
      <main className={styles.main}>
        <div className={styles.stack}>
          <h1 className={styles.headline}>
            <span className={styles.orange}>$500K</span>
            <span className={styles.headlineSep}> · </span>
            12 months
          </h1>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <span className={styles.bullet} aria-hidden>
                ·
              </span>
              <span>Marketing and sales automation</span>
            </li>
            <li className={styles.listItem}>
              <span className={styles.bullet} aria-hidden>
                ·
              </span>
              <span>Coding tokens and software subscriptions</span>
            </li>
            <li className={styles.listItem}>
              <span className={styles.bullet} aria-hidden>
                ·
              </span>
              <span>
                <span className={styles.emphasis}>Field install:</span> one lead technician (electrician and
                carpenter), service truck, ethernet runs, device storage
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

export default PitchDeckIntroDeckEOnPremAsk;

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
    flex w-full flex-col gap-8
  `,
  headline: `
    m-0 whitespace-nowrap text-[72px] font-semibold leading-none tracking-[-0.03em] text-gray-900
  `,
  headlineSep: `
    font-normal text-gray-400
  `,
  orange: `
    font-semibold text-[#FF7C1E]
  `,
  list: `
    m-0 flex list-none flex-col gap-5 p-0
  `,
  listItem: `
    flex gap-4 text-[28px] font-normal leading-[1.45] tracking-[-0.01em] text-gray-800
  `,
  bullet: `
    mt-1 shrink-0 text-[28px] font-bold leading-none text-[#FF7C1E]
  `,
  emphasis: `
    font-semibold text-gray-950
  `,
  branding: `
    pointer-events-none absolute bottom-10 right-10 z-10
  `,
  mark: `
    h-14 w-auto shrink-0
  `,
};
