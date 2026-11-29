'use client';

import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import type { PitchDeckSlide } from '@/model/pitch-deck';
import { useAppDispatch, useAppSelector } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import {
  removePitchDeckSlideThunk,
  reorderPitchDeckSlidesThunk,
  switchPitchDeckSlideThunk,
} from '@/store/thunks/pitch-deck-slides';

type Props = {
  slides: PitchDeckSlide[];
};

export const PitchDeckSlideRail = (props: Props) => {
  const { slides } = props;
  const dispatch = useAppDispatch();
  const slideEditor = useAppSelector((s) => s.currentPitchDeckSlideEditor);
  const { activeSlideId } = slideEditor;

  const handleSelect = (slideId: string) => {
    if (slideId === activeSlideId) return;
    void dispatch(switchPitchDeckSlideThunk(slideId));
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= slides.length) return;
    const nextOrder = [...slides];
    const [moved] = nextOrder.splice(index, 1);
    nextOrder.splice(targetIndex, 0, moved);
    void dispatch(reorderPitchDeckSlidesThunk(nextOrder.map((slide) => slide.id)));
  };

  const handleRemove = (slideId: string) => {
    if (slides.length <= 1) {
      window.alert('A pitch deck must have at least one slide.');
      return;
    }
    if (!window.confirm('Remove this slide?')) return;
    void dispatch(removePitchDeckSlideThunk(slideId)).then((status) => {
      if (status !== 200) return;
      const remaining = slides.filter((slide) => slide.id !== slideId);
      const nextActive = remaining[Math.max(0, slides.findIndex((s) => s.id === slideId) - 1)] ?? remaining[0];
      if (nextActive) void dispatch(switchPitchDeckSlideThunk(nextActive.id));
    });
  };

  return (
    <aside className={styles.rail}>
      <div className={styles.railHeader}>
        <h2 className={styles.railTitle}>Slides</h2>
        <button
          type="button"
          className={styles.addBtn}
          onClick={() => dispatch(PitchDeckBuilderActions.openAddSlideModal())}
        >
          <Plus className={styles.icon} aria-hidden />
          Add
        </button>
      </div>
      <ul className={styles.list}>
        {slides.map((slide, index) => {
          const active = slide.id === activeSlideId;
          return (
            <li key={slide.id} className={active ? styles.itemActive : styles.item}>
              <button type="button" className={styles.selectBtn} onClick={() => handleSelect(slide.id)}>
                <span className={styles.number}>{index + 1}</span>
                <span className={styles.label}>{slide.title}</span>
              </button>
              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.iconBtn}
                  aria-label="Move slide up"
                  disabled={index === 0}
                  onClick={() => handleMove(index, -1)}
                >
                  <ChevronUp className={styles.icon} aria-hidden />
                </button>
                <button
                  type="button"
                  className={styles.iconBtn}
                  aria-label="Move slide down"
                  disabled={index === slides.length - 1}
                  onClick={() => handleMove(index, 1)}
                >
                  <ChevronDown className={styles.icon} aria-hidden />
                </button>
                <button
                  type="button"
                  className={styles.iconBtnDanger}
                  aria-label="Remove slide"
                  onClick={() => handleRemove(slide.id)}
                >
                  <Trash2 className={styles.icon} aria-hidden />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {slides.length === 0 ? (
        <p className={styles.empty}>No slides yet. Add one to get started.</p>
      ) : null}
    </aside>
  );
};

const styles = {
  rail: `
    flex min-h-0 w-full shrink-0 flex-col overflow-hidden rounded-sm border border-gray-200 bg-white
    max-lg:max-h-64 lg:w-56 lg:min-w-56
  `,
  railHeader: `flex items-center justify-between gap-2 border-b border-gray-200 px-3 py-2`,
  railTitle: `text-xs font-semibold uppercase tracking-wide text-gray-500`,
  addBtn: `
    inline-flex items-center gap-1 rounded-md border border-gray-200 px-2 py-1 text-xs font-medium
    text-gray-700 hover:bg-gray-50
  `,
  list: `flex-1 overflow-y-auto py-1`,
  item: `flex items-stretch gap-1 px-1`,
  itemActive: `flex items-stretch gap-1 px-1 bg-orange-50`,
  selectBtn: `flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-2 text-left hover:bg-gray-50`,
  number: `shrink-0 text-xs font-semibold text-gray-400 w-5`,
  label: `truncate text-sm text-gray-900`,
  actions: `flex shrink-0 items-center`,
  iconBtn: `
    inline-flex h-7 w-7 items-center justify-center rounded text-gray-500 hover:bg-gray-100
    disabled:cursor-not-allowed disabled:opacity-30
  `,
  iconBtnDanger: `
    inline-flex h-7 w-7 items-center justify-center rounded text-red-500 hover:bg-red-50
  `,
  icon: `h-3.5 w-3.5`,
  empty: `px-3 py-4 text-xs text-gray-500`,
} as const;
