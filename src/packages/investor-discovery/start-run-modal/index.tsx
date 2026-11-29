'use client';

import { useRouter } from 'next/navigation';
import { INVESTOR_DISCOVERY_RUN_DETAIL_PAGE_PATH } from '@/config/routes';
import { useAppDispatch, useAppSelector } from '@/store';
import { InvestorDiscoveryBuilderActions } from '@/store/builders';
import { CurrentInvestorDiscoveryRunDraftActions } from '@/store/current';
import { startInvestorDiscoveryRunThunk } from '@/store/thunks/investor-discovery';
import { CityInput } from './inputs/city';
import { ExtraQueriesInput } from './inputs/extra-queries';
import { IncludeNationalInput } from './inputs/include-national';
import { InvestorTypesInput } from './inputs/investor-types';
import { MaxPagesPerSiteInput } from './inputs/max-pages-per-site';
import { MaxQueriesInput } from './inputs/max-queries';
import { ResultsPerQueryInput } from './inputs/results-per-query';
import { SectorsInput } from './inputs/sectors';
import { StagesInput } from './inputs/stages';
import { StateInput } from './inputs/state';

/** Zero-prop modal (web ADR 012): open flag on the builder, fields in `currentInvestorDiscoveryRunDraft`. */
export const StartRunModal = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const builder = useAppSelector((state) => state.investorDiscoveryBuilder);
  const isSaving = builder.saveStatus === 'saving';

  if (!builder.isStartRunModalOpen) return null;

  const close = () => {
    dispatch(InvestorDiscoveryBuilderActions.closeStartRunModal());
    dispatch(CurrentInvestorDiscoveryRunDraftActions.reset());
  };

  const submit = async () => {
    const status = await dispatch(startInvestorDiscoveryRunThunk());
    if (status === 200) router.push(INVESTOR_DISCOVERY_RUN_DETAIL_PAGE_PATH);
  };

  return (
    <div className={styles.overlay} role="presentation" onClick={close}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="start-run-title"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h2 id="start-run-title" className={styles.title}>
          New investor search
        </h2>
        <p className={styles.subtitle}>
          Runs in the background: Google searches, then reading each site, then AI extraction and fit scoring.
        </p>

        <div className={styles.grid2}>
          <CityInput />
          <StateInput />
        </div>
        <div className={styles.stack}>
          <IncludeNationalInput />
          <SectorsInput />
          <StagesInput />
          <InvestorTypesInput />
          <ExtraQueriesInput />
        </div>
        <div className={styles.grid3}>
          <MaxQueriesInput />
          <ResultsPerQueryInput />
          <MaxPagesPerSiteInput />
        </div>

        {builder.saveError ? <p className={styles.error}>{builder.saveError}</p> : null}

        <div className={styles.actions}>
          <button type="button" className={styles.secondaryButton} onClick={close}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            disabled={isSaving}
            onClick={() => {
              void submit();
            }}
          >
            {isSaving ? 'Starting…' : 'Start search'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: `
    fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4
  `,
  modal: `
    max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-gray-200 bg-white p-6 shadow-lg
  `,
  title: `
    text-lg font-semibold text-gray-900
  `,
  subtitle: `
    mt-1 text-sm text-gray-600
  `,
  grid2: `
    mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2
  `,
  grid3: `
    mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3
  `,
  stack: `
    mt-4 flex flex-col gap-4
  `,
  error: `
    mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700
  `,
  actions: `
    mt-6 flex justify-end gap-2
  `,
  secondaryButton: `
    cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700
    hover:bg-gray-50
  `,
  primaryButton: `
    cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white
    hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50
  `,
};
