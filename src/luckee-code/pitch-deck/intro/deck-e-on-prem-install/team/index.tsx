'use client';

import { LuckeeMark } from '../_shared/luckee-mark';

/** Deck E slide 9 (Team). Copy: slide-intros.md §9. */
const PitchDeckIntroDeckEOnPremTeam = () => {
  return (
    <div className={styles.root}>
      <p className={styles.slideTag}>Team</p>
      <main className={styles.main}>
        <div className={styles.stack}>
          <h1 className={styles.headline}>Matthew Ruiz · solo founder · Philadelphia</h1>
          <p className={styles.subhead}>Public school roots · building Luckee founder-led in Pennsylvania</p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <span className={styles.bullet} aria-hidden>
                ·
              </span>
              <span>
                <span className={styles.emphasis}>Revature — Salesforce trainer:</span> taught technical concepts at
                scale; maps to explaining complex systems to non-technical customers during install.
              </span>
            </li>
            <li className={styles.listItem}>
              <span className={styles.bullet} aria-hidden>
                ·
              </span>
              <span>
                <span className={styles.emphasis}>Six years agency owner:</span> scoping, shipping, integrations under
                deadline — custom module configuration per customer.
              </span>
            </li>
            <li className={styles.listItem}>
              <span className={styles.bullet} aria-hidden>
                ·
              </span>
              <span>
                <span className={styles.emphasis}>Gallen Restoration crew supervisor:</span> field and trades reality
                before full-time software — on-site install credibility.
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

export default PitchDeckIntroDeckEOnPremTeam;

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
  subhead: `
    m-0 max-w-[1100px] text-[22px] font-medium leading-[1.4] text-gray-600
  `,
  emphasis: `
    font-semibold text-gray-950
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
