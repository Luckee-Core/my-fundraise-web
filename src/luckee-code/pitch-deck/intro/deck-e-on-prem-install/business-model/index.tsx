'use client';

import { LuckeeMark } from '../_shared/luckee-mark';

type BusinessModelRow = {
  label: string;
  value: string;
};

type BusinessModelColumn = {
  title: string;
  rows: BusinessModelRow[];
  ltvLabel: string;
  ltvValue: string;
};

const SMB_COLUMN: BusinessModelColumn = {
  title: 'Small business',
  rows: [
    { label: 'Year-one install', value: '~$1,500–2,500' },
    { label: 'Box', value: 'Standard office desktop' },
    { label: 'Warranty', value: '6–12 mo + 2 semiannual check-ups' },
    { label: 'Luckee Care', value: '~$250–350/yr from year two' },
    { label: 'Growth', value: 'Module adds + light custom work' },
  ],
  ltvLabel: 'Lifetime value',
  ltvValue: '~$5k',
};

const HOUSEHOLD_COLUMN: BusinessModelColumn = {
  title: 'Household ($200k–$1M)',
  rows: [
    { label: 'Year-one install', value: '~$2,500–4,000' },
    { label: 'Box', value: 'Upgraded — more power for home modules' },
    { label: 'Warranty', value: '6–12 mo + 2 semiannual check-ups' },
    { label: 'Luckee Care', value: '~$450–600/yr premium from year two' },
    { label: 'Growth', value: 'More modules + more custom builds' },
  ],
  ltvLabel: 'Lifetime value',
  ltvValue: '~$10k',
};

const BusinessModelColumnPanel = ({ column }: { column: BusinessModelColumn }) => (
  <div className={styles.column}>
    <p className={styles.columnTitle}>{column.title}</p>
    <div className={styles.rows}>
      {column.rows.map((row) => (
        <div className={styles.row} key={row.label}>
          <p className={styles.rowLabel}>{row.label}</p>
          <p className={styles.rowValue}>{row.value}</p>
        </div>
      ))}
    </div>
    <div className={styles.ltvBlock}>
      <p className={styles.ltvLabel}>{column.ltvLabel}</p>
      <p className={styles.ltvValue}>{column.ltvValue}</p>
    </div>
  </div>
);

/** Deck E slide 5 (Business model). Dual-segment HVAC install + Luckee Care + LTV. Copy: slide-intros.md §5. */
const PitchDeckIntroDeckEOnPremBusinessModel = () => {
  return (
    <div className={styles.root}>
      <p className={styles.slideTag}>Business model</p>
      <main className={styles.main}>
        <div className={styles.stack}>
          <h1 className={styles.headline}>Install once. Luckee Care keeps it running.</h1>
          <div className={styles.columns}>
            <BusinessModelColumnPanel column={SMB_COLUMN} />
            <BusinessModelColumnPanel column={HOUSEHOLD_COLUMN} />
          </div>
          <p className={styles.footer}>
            Same module menu · HVAC-style service · year one is the install invoice — LTV builds through Care and
            expansion
          </p>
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
    flex min-h-0 w-full flex-1 flex-col justify-center px-20 pb-20 pt-24 text-left
  `,
  stack: `
    flex w-full flex-col gap-7
  `,
  headline: `
    m-0 w-full text-[40px] font-semibold leading-[1.12] tracking-[-0.02em] text-gray-900
  `,
  columns: `
    grid w-full grid-cols-2 gap-16
  `,
  column: `
    flex min-w-0 flex-col gap-4
  `,
  columnTitle: `
    m-0 text-[24px] font-medium leading-[1.3] tracking-[-0.01em] text-gray-700
  `,
  rows: `
    flex flex-col gap-3
  `,
  row: `
    flex min-w-0 flex-col gap-0.5
  `,
  rowLabel: `
    m-0 text-[16px] font-medium uppercase tracking-[0.08em] text-gray-500
  `,
  rowValue: `
    m-0 text-[22px] font-medium leading-[1.35] tracking-[-0.01em] text-gray-900
  `,
  ltvBlock: `
    flex flex-col gap-1 border-t border-solid border-gray-200 pt-4
  `,
  ltvLabel: `
    m-0 text-[18px] font-medium leading-[1.3] tracking-[-0.01em] text-gray-600
  `,
  ltvValue: `
    m-0 text-[64px] font-semibold leading-none tracking-[-0.03em] text-[#FF7C1E]
  `,
  footer: `
    m-0 border-t border-solid border-gray-200 pt-6 text-[20px] font-normal leading-[1.4] tracking-[-0.01em] text-gray-600
  `,
  branding: `
    pointer-events-none absolute bottom-10 right-10 z-10
  `,
  mark: `
    h-14 w-auto shrink-0
  `,
};
