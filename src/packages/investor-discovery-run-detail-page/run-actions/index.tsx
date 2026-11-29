'use client';

import { ACTIVE_DISCOVERY_RUN_STATUSES, type InvestorDiscoveryStage } from '@/model/investor-discovery';
import { useAppDispatch, useAppSelector } from '@/store';
import { cancelInvestorDiscoveryRunThunk, rerunInvestorDiscoveryStageThunk } from '@/store/thunks/investor-discovery';

const STAGES: Array<{ stage: InvestorDiscoveryStage; label: string; hint: string }> = [
  { stage: 'crawl', label: 'Re-read sites', hint: 'Crawl again, then extract and score' },
  { stage: 'parse', label: 'Re-extract', hint: 'Replace candidates from the saved pages (applies the area filter), then score' },
  { stage: 'fit', label: 'Re-score', hint: 'Score open candidates again' },
];

/** Stop a running run, or re-run a stage of a finished one without paying for the Google searches again. */
export const RunActions = () => {
  const dispatch = useAppDispatch();
  const current = useAppSelector((state) => state.currentInvestorDiscoveryRun);
  const builder = useAppSelector((state) => state.investorDiscoveryBuilder);
  if (!current) return null;
  const isActive = ACTIVE_DISCOVERY_RUN_STATUSES.includes(current.run.status);

  return (
    <div className={styles.row}>
      {isActive ? (
        <button
          type="button"
          className={styles.stopButton}
          onClick={() => {
            void dispatch(cancelInvestorDiscoveryRunThunk());
          }}
        >
          Stop search
        </button>
      ) : (
        STAGES.map(({ stage, label, hint }) => (
          <button
            key={stage}
            type="button"
            title={hint}
            className={styles.button}
            onClick={() => {
              void dispatch(rerunInvestorDiscoveryStageThunk(stage));
            }}
          >
            {label}
          </button>
        ))
      )}
      {builder.actionError ? <span className={styles.error}>{builder.actionError}</span> : null}
    </div>
  );
};

const styles = {
  row: `
    flex flex-wrap items-center gap-2
  `,
  button: `
    cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700
    hover:bg-gray-50
  `,
  stopButton: `
    cursor-pointer rounded-md border border-red-300 bg-white px-3 py-1.5 text-xs font-medium text-red-700
    hover:bg-red-50
  `,
  error: `
    text-sm text-red-600
  `,
};
