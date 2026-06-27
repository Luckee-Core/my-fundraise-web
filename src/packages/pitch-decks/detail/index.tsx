'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { PITCH_DECKS_PATH } from '@/config/routes';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import {
  savePitchDeckSlideTsxThunk,
  selectPitchDeckSlideThunk,
} from '@/store/thunks/pitch-deck-slides';
import { PitchDeckDetailHeader } from './header';
import { PitchDeckSlideRail } from './slide-rail';
import { PitchDeckSlideEditorColumn } from './editor-column';
import { PitchDeckSlidePreviewColumn } from './preview-column';
import { AddPitchDeckSlideModal } from './add-slide-modal';
import { CreatePitchDeckModal } from '../create-pitch-deck-modal';

export const PitchDeckDetailPage = () => {
  const dispatch = useAppDispatch();
  const currentPitchDeck = useAppSelector((state) => state.currentPitchDeck);
  const pitchDeckSlides = useAppSelector((state) => state.pitchDeckSlides);
  const slideEditor = useAppSelector((state) => state.currentPitchDeckSlideEditor);
  const autosaveSignatureRef = useRef<string>('');

  useRegisterBreadcrumbTrail(
    () => [
      { label: 'Pitch Decks', href: PITCH_DECKS_PATH },
      { label: currentPitchDeck?.name ?? 'Pitch deck' },
    ],
    [currentPitchDeck?.name],
  );

  const orderedSlides = useMemo(() => {
    if (!currentPitchDeck?.id) return [];
    return Object.values(pitchDeckSlides)
      .filter((slide) => slide.pitchDeckId === currentPitchDeck.id)
      .sort((a, b) => a.position - b.position);
  }, [currentPitchDeck?.id, pitchDeckSlides]);

  useEffect(() => {
    if (!currentPitchDeck?.id || slideEditor.activeSlideId) return;
    const firstSlide = orderedSlides[0];
    if (firstSlide) {
      void dispatch(selectPitchDeckSlideThunk(firstSlide.id));
    }
  }, [currentPitchDeck?.id, dispatch, orderedSlides, slideEditor.activeSlideId]);

  useEffect(() => {
    if (!slideEditor.activeSlideId) return;
    const signature = `${slideEditor.activeSlideId}:${slideEditor.tsxDraft}`;
    if (autosaveSignatureRef.current === signature) return;

    const timeout = window.setTimeout(() => {
      if (slideEditor.tsxDraft === slideEditor.tsxBaselineForPreview) return;
      void dispatch(savePitchDeckSlideTsxThunk()).then((status) => {
        if (status === 200) {
          autosaveSignatureRef.current = `${slideEditor.activeSlideId}:${slideEditor.tsxDraft}`;
        }
      });
    }, 700);

    return () => window.clearTimeout(timeout);
  }, [
    dispatch,
    slideEditor.activeSlideId,
    slideEditor.tsxBaselineForPreview,
    slideEditor.tsxDraft,
  ]);

  if (!currentPitchDeck) {
    return (
      <div className={styles.emptyRoot}>
        <p className={styles.emptyText}>Select a pitch deck from the list to edit slides.</p>
        <Link href={PITCH_DECKS_PATH} className={styles.emptyLink}>
          Back to pitch decks
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <PitchDeckDetailHeader />
      <div className={styles.shell}>
        <PitchDeckSlideRail slides={orderedSlides} />
        <div className={styles.divider} aria-hidden />
        <PitchDeckSlideEditorColumn />
        <div className={styles.divider} aria-hidden />
        <PitchDeckSlidePreviewColumn />
      </div>
      <AddPitchDeckSlideModal />
      <CreatePitchDeckModal />
    </div>
  );
};

const styles = {
  root: `flex w-full min-w-0 flex-col gap-2 max-lg:flex-none lg:min-h-0 lg:flex-1`,
  shell: `
    flex w-full min-w-0 flex-col gap-4 bg-zinc-50 pt-2 max-lg:flex-none
    lg:flex-1 lg:min-h-0 lg:flex-row lg:items-stretch lg:gap-0 lg:overflow-hidden
  `,
  divider: `hidden lg:block w-px shrink-0 bg-gray-300 self-stretch mx-2`,
  emptyRoot: `flex flex-col items-start gap-3 p-6`,
  emptyText: `text-sm text-gray-600`,
  emptyLink: `text-sm font-medium text-blue-600 hover:text-blue-700`,
} as const;
