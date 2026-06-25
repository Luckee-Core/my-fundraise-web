'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { INVESTORS_PATH } from '@/config/routes';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import { getAllInvestorsThunk, loadInvestorDetailThunk } from '@/store/thunks/investors';
import { InvestorDetailHeader } from './header';
import { InvestorDetailThesisSection } from './thesis-section';
import { InvestorDetailContactsAddButton, InvestorDetailContactsPanel } from './contacts';
import { InvestorDetailPasteContactsButton, InvestorDetailPasteFundProfileButton } from './import-from-text';

export const InvestorDetailPage = () => {
  const dispatch = useAppDispatch();
  const current = useAppSelector((state) => state.currentInvestor);
  const lastOpenedId = useAppSelector((state) => state.investorBuilder.lastOpenedInvestorId);
  const detailLoadStatus = useAppSelector((state) => state.investorBuilder.detailLoadStatus);

  useRegisterBreadcrumbTrail(
    () => [
      { label: 'Investors', href: INVESTORS_PATH },
      { label: current?.name?.trim() || 'Investor detail' },
    ],
    [current?.name],
  );

  useEffect(() => {
    if (!lastOpenedId) {
      return;
    }
    void dispatch(getAllInvestorsThunk());
    void dispatch(loadInvestorDetailThunk(lastOpenedId));
  }, [dispatch, lastOpenedId]);

  if (!lastOpenedId) {
    return (
      <div className={styles.wrap}>
        <p className={styles.empty}>
          No investor selected. Open an investor from the Investors list.
        </p>
      </div>
    );
  }

  const idMatches = current?.id === lastOpenedId;

  if (detailLoadStatus === 'error' && !idMatches) {
    return (
      <div className={styles.wrap}>
        <p className={styles.empty}>Investor not found or failed to load.</p>
      </div>
    );
  }

  if (!idMatches) {
    return (
      <div className={styles.wrap}>
        <p className={styles.empty}>Loading investor…</p>
      </div>
    );
  }

  if (!current) {
    return (
      <div className={styles.wrap}>
        <p className={styles.empty}>Investor not found or failed to load.</p>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <InvestorDetailHeader />

      <div className={styles.twoCol}>
        <section className={styles.widget} aria-labelledby="investor-thesis-heading">
          <div className={styles.widgetHeader}>
            <h3 id="investor-thesis-heading" className={styles.widgetTitle}>
              Thesis and stage
            </h3>
            <div className={styles.widgetActions}>
              <InvestorDetailPasteFundProfileButton />
            </div>
          </div>
          <InvestorDetailThesisSection />
        </section>

        <section className={styles.widget} aria-labelledby="investor-contacts-heading">
          <div className={styles.widgetHeader}>
            <h3 id="investor-contacts-heading" className={styles.widgetTitle}>
              Contacts
            </h3>
            <div className={styles.widgetActions}>
              <InvestorDetailPasteContactsButton />
              <InvestorDetailContactsAddButton />
            </div>
          </div>
          <InvestorDetailContactsPanel />
        </section>
      </div>
    </div>
  );
};

const styles = {
  wrap: `w-full space-y-6`,
  empty: `text-gray-500 py-4 text-sm`,
  twoCol: `grid grid-cols-1 lg:grid-cols-2 gap-4`,
  widget: `
    rounded-lg border border-gray-200/90 bg-white p-4
  `,
  widgetHeader: `
    mb-3 flex flex-wrap items-center justify-between gap-2
  `,
  widgetTitle: `
    text-sm font-semibold text-gray-900
  `,
  widgetActions: `
    flex flex-wrap items-center gap-2
  `,
};
