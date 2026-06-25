'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { TranscriptDataPoint } from '@/model/pitch-deck';
import { getTranscriptDataPointTitle } from '@/packages/youtube-studio/builder-column/data-points/utils';
import { useAppDispatch, useAppSelector } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import {
  MAX_SELECTED_TRANSCRIPT_DATA_POINTS_FOR_SLIDE_COACH,
  PitchDeckSlideCoachTranscriptDataPointJunctionsActions,
} from '@/store/dumps/pitchDeckSlideCoachTranscriptDataPointJunctions';
import { loadTranscriptDataPointsForPitchDeckContextThunk } from '@/store/thunks/transcript-data-points';

const normalizeSearch = (q: string): string => q.trim().toLowerCase();

const rowHaystack = (p: TranscriptDataPoint): string =>
  [
    getTranscriptDataPointTitle(p.content),
    p.content,
    p.sourceContext ?? '',
    ...p.tags,
  ]
    .join(' ')
    .toLowerCase();

/**
 * Browse and multi-select YouTube transcript data points to attach as context for the slide coach.
 */
export const PitchDeckTranscriptContextPanel = () => {
  const dispatch = useAppDispatch();
  const [refreshBusy, setRefreshBusy] = useState(false);

  const searchQuery = useAppSelector((s) => s.pitchDeckBuilder.transcriptDataPointsContextSearchQuery);
  const transcriptFilterId = useAppSelector(
    (s) => s.pitchDeckBuilder.transcriptDataPointsContextTranscriptFilterId,
  );
  const pitchDeckId = useAppSelector((s) => s.currentPitchDeck?.id ?? '');
  const slideCoachTranscriptJunctions = useAppSelector(
    (s) => s.pitchDeckSlideCoachTranscriptDataPointJunctions ?? {},
  );
  const selectedIds = useMemo(() => {
    if (!pitchDeckId) return [];
    return Object.values(slideCoachTranscriptJunctions)
      .filter((j) => j.pitchDeckId === pitchDeckId)
      .sort((a, b) => a.position - b.position)
      .map((j) => j.transcriptDataPointId);
  }, [pitchDeckId, slideCoachTranscriptJunctions]);
  const transcriptDataPoints = useAppSelector((s) => s.transcriptDataPoints);
  const youtubeTranscripts = useAppSelector((s) => s.youtubeTranscripts);

  const runLoad = useCallback(async () => {
    setRefreshBusy(true);
    try {
      await dispatch(loadTranscriptDataPointsForPitchDeckContextThunk());
    } finally {
      setRefreshBusy(false);
    }
  }, [dispatch]);

  useEffect(() => {
    void runLoad();
  }, [runLoad]);

  const transcriptOptions = useMemo(() => {
    return Object.values(youtubeTranscripts).sort((a, b) =>
      a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }),
    );
  }, [youtubeTranscripts]);

  const allRows = useMemo((): TranscriptDataPoint[] => {
    return Object.values(transcriptDataPoints).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [transcriptDataPoints]);

  const filteredRows = useMemo(() => {
    let rows = allRows;
    if (transcriptFilterId.trim()) {
      rows = rows.filter((p) => p.transcriptId === transcriptFilterId);
    }
    const q = normalizeSearch(searchQuery);
    if (!q) return rows;
    return rows.filter((p) => rowHaystack(p).includes(q));
  }, [allRows, searchQuery, transcriptFilterId]);

  const totalMerged = allRows.length;

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <div className={styles.panelHeaderText}>
          <span className={styles.panelTitle}>YouTube clips for coach</span>
          <span className={styles.panelMeta}>
            {totalMerged} loaded · {selectedIds.length}/{MAX_SELECTED_TRANSCRIPT_DATA_POINTS_FOR_SLIDE_COACH}{' '}
            selected for next message
          </span>
        </div>
        <button
          type="button"
          className={styles.refreshBtn}
          disabled={refreshBusy}
          onClick={() => void runLoad()}
        >
          {refreshBusy ? 'Loading…' : 'Refresh'}
        </button>
      </div>

      <div className={styles.filters}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Filter by title, tags, text…"
          value={searchQuery}
          onChange={(e) => dispatch(PitchDeckBuilderActions.setTranscriptDataPointsContextSearchQuery(e.target.value))}
        />
        <select
          className={styles.select}
          value={transcriptFilterId}
          onChange={(e) =>
            dispatch(PitchDeckBuilderActions.setTranscriptDataPointsContextTranscriptFilterId(e.target.value))
          }
        >
          <option value="">All videos</option>
          {transcriptOptions.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={styles.clearBtn}
          disabled={!pitchDeckId || selectedIds.length === 0}
          onClick={() => {
            if (!pitchDeckId) return;
            dispatch(PitchDeckSlideCoachTranscriptDataPointJunctionsActions.clearForPitchDeck(pitchDeckId));
          }}
        >
          Clear selection
        </button>
      </div>

      <div className={styles.listWrap} role="region" aria-label="Transcript data points">
        {filteredRows.length === 0 ? (
          <p className={styles.empty}>
            {totalMerged === 0
              ? 'No data points yet. Add YouTube videos and run extraction, then tap Refresh.'
              : 'No matches for this filter.'}
          </p>
        ) : (
          <ul className={styles.list}>
            {filteredRows.map((p) => {
              const checked = selectedIds.includes(p.id);
              const transcriptTitle = youtubeTranscripts[p.transcriptId]?.title ?? 'Video';
              const atCap =
                !checked && selectedIds.length >= MAX_SELECTED_TRANSCRIPT_DATA_POINTS_FOR_SLIDE_COACH;
              return (
                <li key={p.id} className={styles.row}>
                  <label className={styles.rowLabel}>
                    <input
                      type="checkbox"
                      className={styles.checkbox}
                      checked={checked}
                      disabled={!pitchDeckId || atCap}
                      onChange={() => {
                        if (!pitchDeckId) return;
                        dispatch(
                          PitchDeckSlideCoachTranscriptDataPointJunctionsActions.toggleJunction({
                            pitchDeckId,
                            transcriptDataPointId: p.id,
                          }),
                        );
                      }}
                    />
                    <span className={styles.rowBody}>
                      <span className={styles.rowTitle}>{getTranscriptDataPointTitle(p.content)}</span>
                      <span className={styles.rowMeta}>{transcriptTitle}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

const styles = {
  panel: `
    shrink-0 border-b border-gray-200 bg-white px-3 py-2
  `,
  panelHeader: `
    flex flex-wrap items-start justify-between gap-2
  `,
  panelHeaderText: `flex min-w-0 flex-col gap-0.5`,
  panelTitle: `text-xs font-semibold text-gray-900`,
  panelMeta: `text-[11px] text-gray-500`,
  refreshBtn: `
    shrink-0 rounded-md border border-gray-300 bg-white px-2.5 py-1 text-[11px] font-medium text-gray-700
    hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60
  `,
  filters: `
    mt-2 flex flex-wrap items-center gap-2
  `,
  searchInput: `
    min-w-[140px] flex-1 rounded-md border border-gray-200 bg-white px-2 py-1 text-xs text-gray-900
    placeholder:text-gray-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400
  `,
  select: `
    max-w-[200px] rounded-md border border-gray-200 bg-white px-2 py-1 text-xs text-gray-900
    focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400
  `,
  clearBtn: `
    rounded-md border border-gray-200 bg-gray-50 px-2 py-1 text-[11px] font-medium text-gray-700
    hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50
  `,
  listWrap: `
    mt-2 max-h-[200px] min-h-[72px] overflow-y-auto rounded-md border border-gray-100 bg-gray-50/80
  `,
  empty: `
    px-3 py-6 text-center text-xs text-gray-500
  `,
  list: `divide-y divide-gray-100`,
  row: `bg-white`,
  rowLabel: `
    flex cursor-pointer items-start gap-2 px-2 py-1.5 hover:bg-gray-50
  `,
  checkbox: `mt-0.5 shrink-0`,
  rowBody: `flex min-w-0 flex-col gap-0.5`,
  rowTitle: `text-xs font-medium text-gray-900 line-clamp-2`,
  rowMeta: `text-[10px] text-gray-500 truncate`,
} as const;
