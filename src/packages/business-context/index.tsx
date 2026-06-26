'use client';

import { useEffect, useMemo, useState } from 'react';
import type { BusinessFact } from '@/model/business-context';
import { useAppDispatch, useAppSelector } from '@/store';
import { loadBusinessContextThunk, seedDeckEThunk } from '@/store/thunks/business-context';
import { BUSINESS_CONTEXT_PATH } from '@/config/routes';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import { BusinessContextSectionCard } from './BusinessContextSectionCard';
import { AddSectionForm } from './AddSectionForm';

export const BusinessContextPage = () => {
  const dispatch = useAppDispatch();
  const sectionsDump = useAppSelector((state) => state.businessContextSections);
  const factsDump = useAppSelector((state) => state.businessFacts);
  const builder = useAppSelector((state) => state.businessContextBuilder);
  const [isAddSectionOpen, setIsAddSectionOpen] = useState(false);

  useRegisterBreadcrumbTrail(() => [{ label: 'Business Context', href: BUSINESS_CONTEXT_PATH }], []);

  useEffect(() => {
    void dispatch(loadBusinessContextThunk());
  }, [dispatch]);

  const sections = useMemo(
    () =>
      Object.values(sectionsDump).sort(
        (a, b) => a.sortOrder - b.sortOrder || a.label.localeCompare(b.label),
      ),
    [sectionsDump],
  );

  const factsBySectionId = useMemo(() => {
    const map = new Map<string, BusinessFact[]>();
    Object.values(factsDump).forEach((fact) => {
      const list = map.get(fact.sectionId) ?? [];
      list.push(fact);
      map.set(fact.sectionId, list);
    });
    return map;
  }, [factsDump]);

  const handleSeed = () => {
    void dispatch(seedDeckEThunk({ includePitchDeck: true }));
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Business Context</h1>
          <p className={styles.subtitle}>
            Atomic facts about your business, organized by section. Used in AI prompts at action time.
          </p>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.secondaryButton} onClick={() => setIsAddSectionOpen(true)}>
            + Add section
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={handleSeed}
            disabled={builder.seedStatus === 'loading'}
          >
            {builder.seedStatus === 'loading' ? 'Importing…' : 'Import Deck E seed'}
          </button>
        </div>
      </header>

      {builder.error ? <p className={styles.error}>{builder.error}</p> : null}
      {builder.loadStatus === 'loading' ? <p className={styles.muted}>Loading…</p> : null}

      {isAddSectionOpen ? (
        <AddSectionForm onClose={() => setIsAddSectionOpen(false)} />
      ) : null}

      <div className={styles.sections}>
        {sections.map((section) => (
          <BusinessContextSectionCard
            key={section.id}
            section={section}
            facts={factsBySectionId.get(section.id) ?? []}
          />
        ))}
        {sections.length === 0 && builder.loadStatus === 'loaded' ? (
          <p className={styles.muted}>No sections yet. Import Deck E seed or add a section.</p>
        ) : null}
      </div>
    </div>
  );
};

const styles = {
  page: `
    flex h-full min-h-0 flex-col gap-4 overflow-y-auto p-6
  `,
  header: `
    flex flex-wrap items-start justify-between gap-4
  `,
  title: `
    text-2xl font-semibold text-slate-900
  `,
  subtitle: `
    mt-1 max-w-2xl text-sm text-slate-600
  `,
  actions: `
    flex flex-wrap gap-2
  `,
  primaryButton: `
    rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700
    disabled:opacity-50
  `,
  secondaryButton: `
    rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700
  `,
  sections: `
    flex flex-col gap-4
  `,
  error: `
    text-sm text-red-600
  `,
  muted: `
    text-sm text-slate-500
  `,
};
