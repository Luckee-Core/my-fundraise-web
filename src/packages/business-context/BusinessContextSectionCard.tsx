'use client';

import { useMemo, useState } from 'react';
import type { BusinessContextSection, BusinessFact } from '@/model/business-context';
import { useAppDispatch } from '@/store';
import { saveBusinessFactThunk } from '@/store/thunks/business-context';
import { getWorkspaceUserId } from '@/utils/auth';
import { BusinessFactRow } from './BusinessFactRow';

type BusinessContextSectionCardProps = {
  section: BusinessContextSection;
  facts: BusinessFact[];
};

export const BusinessContextSectionCard = ({ section, facts }: BusinessContextSectionCardProps) => {
  const dispatch = useAppDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const [newFactKey, setNewFactKey] = useState('');
  const [newFactValue, setNewFactValue] = useState('');

  const sortedFacts = useMemo(
    () => [...facts].sort((a, b) => a.sortOrder - b.sortOrder || a.factKey.localeCompare(b.factKey)),
    [facts],
  );

  const handleAddFact = async () => {
    const userId = getWorkspaceUserId();
    const key = newFactKey.trim();
    if (!userId || !key) return;
    const status = await dispatch(
      saveBusinessFactThunk({
        userId,
        sectionId: section.id,
        factKey: key,
        factValue: newFactValue,
        sortOrder: sortedFacts.length,
      }),
    );
    if (status === 200) {
      setNewFactKey('');
      setNewFactValue('');
      setIsAdding(false);
    }
  };

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <h2 className={styles.title}>{section.label}</h2>
        {section.description ? <p className={styles.description}>{section.description}</p> : null}
      </header>
      <div className={styles.facts}>
        {sortedFacts.map((fact) => (
          <BusinessFactRow key={fact.id} fact={fact} />
        ))}
      </div>
      {isAdding ? (
        <div className={styles.addForm}>
          <input
            className={styles.input}
            placeholder="fact_key"
            value={newFactKey}
            onChange={(e) => setNewFactKey(e.target.value)}
          />
          <textarea
            className={styles.input}
            placeholder="Fact value"
            value={newFactValue}
            onChange={(e) => setNewFactValue(e.target.value)}
            rows={2}
          />
          <div className={styles.addActions}>
            <button type="button" className={styles.primaryButton} onClick={() => void handleAddFact()}>
              Add fact
            </button>
            <button type="button" className={styles.secondaryButton} onClick={() => setIsAdding(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className={styles.addLink} onClick={() => setIsAdding(true)}>
          + Add fact
        </button>
      )}
    </section>
  );
};

const styles = {
  card: `
    rounded-lg border border-slate-200 bg-white p-5 shadow-sm
  `,
  header: `
    mb-4 border-b border-slate-100 pb-3
  `,
  title: `
    text-lg font-semibold text-slate-900
  `,
  description: `
    mt-1 text-sm text-slate-500
  `,
  facts: `
    flex flex-col
  `,
  addLink: `
    mt-3 text-sm font-medium text-orange-600 hover:text-orange-700
  `,
  addForm: `
    mt-4 flex flex-col gap-2
  `,
  input: `
    w-full rounded-md border border-slate-300 px-3 py-2 text-sm
  `,
  addActions: `
    flex gap-2
  `,
  primaryButton: `
    rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white
  `,
  secondaryButton: `
    rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700
  `,
};
