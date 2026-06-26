'use client';

import { useState } from 'react';
import { useAppDispatch } from '@/store';
import { createBusinessContextSectionThunk } from '@/store/thunks/business-context';
import { getWorkspaceUserId } from '@/utils/auth';

type AddSectionFormProps = {
  onClose: () => void;
};

export const AddSectionForm = ({ onClose }: AddSectionFormProps) => {
  const dispatch = useAppDispatch();
  const [sectionKey, setSectionKey] = useState('');
  const [label, setLabel] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async () => {
    const userId = getWorkspaceUserId();
    const key = sectionKey.trim();
    const name = label.trim();
    if (!userId || !key || !name) return;
    const status = await dispatch(
      createBusinessContextSectionThunk({
        userId,
        sectionKey: key,
        label: name,
        description: description.trim() || null,
      }),
    );
    if (status === 200) {
      onClose();
    }
  };

  return (
    <div className={styles.panel}>
      <h3 className={styles.title}>Add section</h3>
      <input
        className={styles.input}
        placeholder="section_key (e.g. yc_application)"
        value={sectionKey}
        onChange={(e) => setSectionKey(e.target.value)}
      />
      <input
        className={styles.input}
        placeholder="Label"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
      />
      <textarea
        className={styles.input}
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
      />
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={() => void handleSubmit()}>
          Create section
        </button>
        <button type="button" className={styles.secondary} onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
};

const styles = {
  panel: `
    rounded-lg border border-slate-200 bg-slate-50 p-4
  `,
  title: `
    mb-3 text-sm font-semibold text-slate-900
  `,
  input: `
    mb-2 w-full rounded-md border border-slate-300 px-3 py-2 text-sm
  `,
  actions: `
    flex gap-2
  `,
  primary: `
    rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white
  `,
  secondary: `
    rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700
  `,
};
