'use client';

import type { ReactNode } from 'react';
import type { PitchDeckSlideStudioKey } from '@/model/pitch-deck';
import { useAppDispatch, useAppSelector } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import { PitchDeckSection } from '../pitch-deck-section';
import { SlideGuidancePanel } from '../guidance';

export type PitchDeckSlideStudioSection = {
  id: string;
  slideKey: PitchDeckSlideStudioKey;
  title: string;
  description: string;
  form: ReactNode;
  preview: ReactNode;
};

type Props = {
  sections: PitchDeckSlideStudioSection[];
  slideNumberOffset: number;
};

/**
 * Segmented slide switcher + single active `PitchDeckSection` (forms, preview, guidance).
 */
export const PitchDeckSlideStudioBuilderShell = (props: Props) => {
  const { sections, slideNumberOffset } = props;
  const dispatch = useAppDispatch();
  const activeSlideKey = useAppSelector((s) => s.pitchDeckBuilder.activeStudioSlideKey);
  const currentPitchDeck = useAppSelector((s) => s.currentPitchDeck);
  const guidanceState = useAppSelector((s) => s.pitchDeckSlideGuidance);

  const active =
    sections.find((s) => s.slideKey === activeSlideKey) ?? sections[0] ?? null;
  const indexInStudio = active ? sections.findIndex((s) => s.id === active.id) : 0;
  const slideNumber = slideNumberOffset + Math.max(0, indexInStudio) + 1;

  if (!active) {
    return (
      <div className={styles.fallback}>
        <p className={styles.fallbackText}>No studio slides configured.</p>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <div className={styles.studioRow}>
        <div className={styles.segmentGroup}>
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              className={activeSlideKey === s.slideKey ? styles.segmentActive : styles.segment}
              onClick={() => dispatch(PitchDeckBuilderActions.setActiveStudioSlideKey(s.slideKey))}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.scroll}>
        <PitchDeckSection
          key={active.id}
          slideNumber={slideNumber}
          slideId={`slide-studio-${active.id}`}
          title={active.title}
          description={active.description}
          form={active.form}
          preview={active.preview}
          guidance={<SlideGuidancePanel slideKey={active.slideKey} />}
          guidanceVersionCount={
            currentPitchDeck
              ? guidanceState[`${currentPitchDeck.id}:${active.slideKey}`]?.history?.length ?? 0
              : 0
          }
          guidanceLoading={
            currentPitchDeck
              ? Boolean(guidanceState[`${currentPitchDeck.id}:${active.slideKey}`]?.isGenerating)
              : false
          }
        />
      </div>
    </div>
  );
};

const styles = {
  root: `
    flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white
  `,
  fallback: `flex flex-1 items-center justify-center p-6`,
  fallbackText: `text-sm text-gray-500`,
  studioRow: `
    shrink-0 border-b border-gray-200/80 bg-white px-3 py-3
  `,
  segmentGroup: `
    flex flex-wrap gap-1.5
  `,
  segment: `
    rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700
    hover:border-gray-400 hover:bg-gray-50
  `,
  segmentActive: `
    rounded-full border border-blue-300 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800
  `,
  scroll: `
    min-h-0 flex-1 overflow-y-auto pr-1
  `,
};
