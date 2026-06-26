'use client';

import { useMemo, useState } from 'react';
import type { BusinessFact } from '@/model/business-context';
import { useAppDispatch } from '@/store';
import { saveBusinessFactThunk } from '@/store/thunks/business-context';
import { getWorkspaceUserId } from '@/utils/auth';

type BusinessFactRowProps = {
  fact: BusinessFact;
};

export const BusinessFactRow = ({ fact }: BusinessFactRowProps) => {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState(fact.factValue);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const handleSave = async () => {
    const userId = getWorkspaceUserId();
    if (!userId) return;
    setSaveStatus('saving');
    const status = await dispatch(
      saveBusinessFactThunk({
        userId,
        sectionId: fact.sectionId,
        factKey: fact.factKey,
        factValue: value,
        sortOrder: fact.sortOrder,
      }),
    );
    setSaveStatus(status === 200 ? 'saved' : 'error');
    if (status === 200) {
      setTimeout(() => setSaveStatus('idle'), 1500);
    }
  };

  const saveLabel = useMemo(() => {
    if (saveStatus === 'saving') return 'Saving…';
    if (saveStatus === 'saved') return 'Saved';
    if (saveStatus === 'error') return 'Error';
    return 'Save';
  }, [saveStatus]);

  return (
    <div className={styles.row}>
      <label className={styles.keyLabel}>{fact.factKey}</label>
      <textarea
        className={styles.input}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={2}
      />
      <button type="button" className={styles.saveButton} onClick={() => void handleSave()}>
        {saveLabel}
      </button>
    </div>
  );
};

const styles = {
  row: `
    grid grid-cols-[140px_1fr_auto] items-start gap-3 border-b border-slate-200 py-3
  `,
  keyLabel: `
    pt-2 text-sm font-medium text-slate-600
  `,
  input: `
    w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900
  `,
  saveButton: `
    rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800
  `,
};
