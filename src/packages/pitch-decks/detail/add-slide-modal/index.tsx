'use client';

import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import type { PitchDeckSlideTemplateKey } from '@/model/pitch-deck';
import { PITCH_DECK_SLIDE_TEMPLATE_CATALOG } from '@/packages/pitch-decks/templates';
import {
  addPitchDeckSlideThunk,
  selectPitchDeckSlideThunk,
} from '@/store/thunks/pitch-deck-slides';

export const AddPitchDeckSlideModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((s) => s.pitchDeckBuilder.isAddSlideModalOpen);
  const [selectedTemplate, setSelectedTemplate] = useState<PitchDeckSlideTemplateKey | 'blank'>('cover');
  const [isAdding, setIsAdding] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    dispatch(PitchDeckBuilderActions.closeAddSlideModal());
  };

  const handleAdd = async () => {
    setIsAdding(true);
    const slideId = await dispatch(
      addPitchDeckSlideThunk({
        templateKey: selectedTemplate === 'blank' ? null : selectedTemplate,
      })
    );
    setIsAdding(false);
    if (slideId) {
      void dispatch(selectPitchDeckSlideThunk(slideId));
      handleClose();
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3 className={styles.title}>Add slide</h3>
        <p className={styles.description}>Pick a template or start with a blank slide.</p>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="slide-template">
            Template
          </label>
          <select
            id="slide-template"
            className={styles.input}
            value={selectedTemplate}
            onChange={(e) =>
              setSelectedTemplate(e.target.value as PitchDeckSlideTemplateKey | 'blank')
            }
          >
            <option value="blank">Blank custom slide</option>
            {PITCH_DECK_SLIDE_TEMPLATE_CATALOG.map((entry) => (
              <option key={entry.key} value={entry.key}>
                {entry.label}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.actions}>
          <button type="button" onClick={handleClose} className={styles.secondaryButton}>
            Cancel
          </button>
          <button
            type="button"
            onClick={() => void handleAdd()}
            className={styles.primaryButton}
            disabled={isAdding}
          >
            {isAdding ? 'Adding…' : 'Add slide'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: `fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4`,
  modal: `w-full max-w-md rounded-lg border border-gray-200 bg-white p-5`,
  title: `text-lg font-semibold text-gray-900`,
  description: `mt-1 text-sm text-gray-600`,
  field: `mt-4 flex flex-col gap-1`,
  label: `text-xs font-medium text-gray-700`,
  input: `
    rounded-md border border-gray-300 px-3 py-2 text-sm
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
  actions: `mt-5 flex justify-end gap-2`,
  primaryButton: `
    rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white
    hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60
  `,
  secondaryButton: `
    rounded-md border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50
  `,
} as const;
