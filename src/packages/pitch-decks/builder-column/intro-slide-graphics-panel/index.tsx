'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import {
  INTRO_PITCH_DECK_SLIDE_KEYS,
  type IntroPitchDeckSlideKey,
  type PitchDeckIntroSlideGraphic,
} from '@/model/pitch-deck';
import {
  loadPitchDeckIntroSlideGraphicsThunk,
  upsertPitchDeckIntroSlideGraphicThunk,
} from '@/store/thunks';
import { fetchGraphicsThunk } from '@/store/thunks/graphics';
import { getWorkspaceUserId } from '@/utils/auth';
import type { Graphic } from '@/api/graphics';

const NONE_VALUE = '';

const formatSlideLabel = (slideKey: IntroPitchDeckSlideKey): string =>
  slideKey
    .split('_')
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');

/**
 * For intro (`intro_screener`) decks: map each intro slide to an existing graphic.
 */
export const PitchDeckIntroSlideGraphicsPanel = () => {
  const dispatch = useAppDispatch();
  const currentPitchDeck = useAppSelector((s) => s.currentPitchDeck);
  const graphicsById = useAppSelector((s) => s.graphics);
  const introJunctionsById = useAppSelector((s) => s.pitchDeckIntroSlideGraphicJunctions ?? {});
  const userId = getWorkspaceUserId();
  const [busySlideKey, setBusySlideKey] = useState<IntroPitchDeckSlideKey | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const deckId = currentPitchDeck?.id ?? '';
  const isIntro = currentPitchDeck?.deckType === 'intro_screener';

  const assignments = useMemo((): Partial<
    Record<IntroPitchDeckSlideKey, PitchDeckIntroSlideGraphic>
  > => {
    if (!isIntro || !deckId) return {};
    const bySlide: Partial<Record<IntroPitchDeckSlideKey, PitchDeckIntroSlideGraphic>> = {};
    for (const row of Object.values(introJunctionsById)) {
      if (row.pitchDeckId === deckId) {
        bySlide[row.slideKey] = row;
      }
    }
    return bySlide;
  }, [deckId, introJunctionsById, isIntro]);

  const graphicsSorted = useMemo(() => {
    const list = Object.values(graphicsById) as Graphic[];
    return list.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  }, [graphicsById]);

  useEffect(() => {
    if (!isIntro || !deckId) return;
    void dispatch(fetchGraphicsThunk());
    void dispatch(loadPitchDeckIntroSlideGraphicsThunk(deckId));
  }, [deckId, dispatch, isIntro]);

  const onSelectGraphic = useCallback(
    async (slideKey: IntroPitchDeckSlideKey, raw: string) => {
      if (!deckId) return;
      const imageGraphicId = raw === NONE_VALUE ? null : raw;
      setBusySlideKey(slideKey);
      setSaveError(null);
      const status = await dispatch(
        upsertPitchDeckIntroSlideGraphicThunk({
          pitchDeckId: deckId,
          slideKey,
          imageGraphicId,
        }),
      );
      setBusySlideKey(null);
      if (status !== 200) {
        setSaveError('Could not save this assignment. Check the server and that the DB migration is applied.');
      }
    },
    [deckId, dispatch],
  );

  if (!isIntro || !deckId) {
    return null;
  }

  return (
    <section className={styles.section} aria-label="Intro deck graphics">
      <h3 className={styles.heading}>Intro slides → Graphics</h3>
      <p className={styles.help}>
        Pick an existing graphic per slide (same asset can be reused across decks).
      </p>
      {saveError ? <p className={styles.error}>{saveError}</p> : null}
      <div className={styles.table}>
        {INTRO_PITCH_DECK_SLIDE_KEYS.map((slideKey) => {
          const row = assignments[slideKey];
          const value = row?.imageGraphicId ?? NONE_VALUE;
          const busy = busySlideKey === slideKey;
          return (
            <div className={styles.row} key={slideKey}>
              <span className={styles.slideLabel}>{formatSlideLabel(slideKey)}</span>
              <select
                className={styles.select}
                value={value}
                disabled={busy}
                onChange={(e) => {
                  void onSelectGraphic(slideKey, e.target.value);
                }}
                aria-label={`Graphic for ${formatSlideLabel(slideKey)}`}
              >
                <option value={NONE_VALUE}>— None —</option>
                {graphicsSorted.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title?.trim() ? g.title : `Untitled (${g.id.slice(0, 8)}…)`}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const styles = {
  section: `
    border-b border-gray-200 bg-white px-4 py-4
  `,
  heading: `
    text-sm font-semibold text-gray-900
  `,
  help: `
    mt-1 text-xs text-gray-600
  `,
  error: `
    mt-2 rounded border border-red-200 bg-red-50 px-2 py-1.5 text-xs text-red-800
  `,
  table: `
    mt-3 flex flex-col gap-2
  `,
  row: `
    flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3
  `,
  slideLabel: `
    shrink-0 text-xs font-medium text-gray-700 sm:w-40
  `,
  select: `
    min-w-0 flex-1 rounded border border-gray-300 bg-white px-2 py-1.5 text-sm text-gray-900
  `,
} as const;
