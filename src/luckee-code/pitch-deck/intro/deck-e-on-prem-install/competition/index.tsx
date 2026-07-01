'use client';

import { LuckeeMark } from '../_shared/luckee-mark';

type MatrixSymbol = '✓' | '~' | '—';

type CompetitionMatrixRow = {
  label: string;
  luckee: MatrixSymbol;
  cloud: MatrixSymbol;
  gpuOnPrem: MatrixSymbol;
};

const COMPETITION_MATRIX_ROWS: CompetitionMatrixRow[] = [
  {
    label: 'Software + Postgres run the workflow loop',
    luckee: '✓',
    cloud: '—',
    gpuOnPrem: '—',
  },
  {
    label: 'AIP + NBA — staged AI; operator approves',
    luckee: '✓',
    cloud: '~',
    gpuOnPrem: '—',
  },
  {
    label: 'Data and workflows stay on your LAN',
    luckee: '✓',
    cloud: '—',
    gpuOnPrem: '✓',
  },
  {
    label: 'Installed and maintained like traditional software',
    luckee: '✓',
    cloud: '—',
    gpuOnPrem: '~',
  },
  {
    label: 'Accessible brain box — minimal GPU, retail-class desktop',
    luckee: '✓',
    cloud: '~',
    gpuOnPrem: '—',
  },
];

/** Deck E slide 6 (Competition). Comparison matrix. Copy: slide-intros.md §7. */
const PitchDeckIntroDeckEOnPremCompetition = () => {
  return (
    <div className={styles.root}>
      <p className={styles.slideTag}>Competition</p>
      <main className={styles.main}>
        <h1 className={styles.headline}>Less GPU. More software. AI where it helps.</h1>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.thCorner} scope="col" />
                <th className={styles.thLuckee} scope="col">
                  Luckee
                </th>
                <th className={styles.th} scope="col">
                  Cloud AI / Big SaaS
                </th>
                <th className={styles.th} scope="col">
                  GPU on-prem appliances
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPETITION_MATRIX_ROWS.map((row) => (
                <tr key={row.label}>
                  <th className={styles.rowHead} scope="row">
                    {row.label}
                  </th>
                  <td className={styles.cell}>{row.luckee}</td>
                  <td className={styles.cell}>{row.cloud}</td>
                  <td className={styles.cell}>{row.gpuOnPrem}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.close}>
          Low GPU need = an AI brain anyone can afford to install.
        </p>
      </main>
      <div className={styles.branding} aria-hidden>
        <LuckeeMark className={styles.mark} />
      </div>
    </div>
  );
};

export default PitchDeckIntroDeckEOnPremCompetition;

const styles = {
  root: `
    relative mx-auto flex h-full min-h-0 w-full max-w-[1920px] flex-col overflow-hidden
    aspect-video bg-white
  `,
  slideTag: `
    pointer-events-none absolute left-10 top-8 z-20 text-[16px] font-medium uppercase tracking-[0.2em] text-gray-500
  `,
  main: `
    mx-auto flex min-h-0 w-full max-w-[1680px] flex-1 flex-col justify-center gap-7 px-24 pb-20 pt-28 text-left
  `,
  headline: `
    m-0 text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-gray-900
  `,
  tableWrap: `
    w-full min-w-0 max-w-[1680px] overflow-x-auto
  `,
  table: `
    w-full border-collapse text-left text-[18px] text-gray-800
  `,
  thCorner: `
    w-[32%] border-b border-r border-gray-200 bg-white p-0
  `,
  thLuckee: `
    border-b border-gray-200 bg-white px-4 py-3.5 text-left text-[16px] font-semibold uppercase tracking-[0.14em] text-[#FF7C1E]
  `,
  th: `
    border-b border-gray-200 bg-white px-4 py-3.5 text-left text-[16px] font-semibold uppercase tracking-[0.14em] text-gray-700
  `,
  rowHead: `
    border-b border-r border-gray-200 bg-white px-4 py-3 text-left text-[17px] font-medium leading-snug text-gray-800
  `,
  cell: `
    border-b border-gray-200 px-4 py-3 text-center text-[26px] font-semibold text-gray-900
  `,
  close: `
    m-0 border-t border-solid border-gray-200 pt-6 text-[26px] font-semibold leading-[1.35] tracking-[-0.01em] text-gray-900
  `,
  branding: `
    pointer-events-none absolute bottom-10 right-10 z-10
  `,
  mark: `
    h-14 w-auto shrink-0
  `,
};
