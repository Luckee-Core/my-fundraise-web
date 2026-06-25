'use client';

import { useCallback, useEffect, useState } from 'react';
import { PITCH_DECK_SLIDE_STUDIO_KEYS, type PitchDeckSlideStudioKey } from '@/model/pitch-deck';
import { useAppDispatch, useAppSelector } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import {
  loadPitchDeckSlideStudioLedgerThunk,
  sendPitchDeckSlideStudioMessageThunk,
} from '@/store/thunks/pitch-deck-slide-studio';
import { makePitchDeckSlideStudioLedgerKey } from '@/utils/pitch-deck/make-pitch-deck-slide-studio-ledger-key';

const SLIDE_LABELS: Record<PitchDeckSlideStudioKey, string> = {
  cover: 'Cover',
  problem: 'Problem',
  solution: 'Solution',
  market: 'Market',
  ask: 'Ask',
};

/**
 * Left pane: per-slide coach chat (ledger keyed by deck + slide).
 */
export const PitchDeckSlideStudioChatColumn = () => {
  const dispatch = useAppDispatch();
  const deckId = useAppSelector((s) => s.currentPitchDeck?.id ?? '');
  const slideKey = useAppSelector((s) => s.pitchDeckBuilder.activeStudioSlideKey);
  const ledgerKey = deckId ? makePitchDeckSlideStudioLedgerKey(deckId, slideKey) : '';
  const turns = useAppSelector((s) =>
    ledgerKey ? s.pitchDeckSlideStudio.turnsByLedgerKey[ledgerKey] ?? [] : [],
  );
  const isPosting = useAppSelector((s) => s.pitchDeckSlideStudio.isPostingMessage);
  const isLoadingLedger = useAppSelector((s) => s.pitchDeckSlideStudio.isLoadingLedger);
  const chatError = useAppSelector((s) => s.pitchDeckSlideStudio.chatPostError);
  const selectedClipCount = useAppSelector((s) => {
    const id = s.currentPitchDeck?.id ?? '';
    if (!id) return 0;
    let n = 0;
    for (const row of Object.values(s.pitchDeckSlideCoachTranscriptDataPointJunctions)) {
      if (row.pitchDeckId === id) n += 1;
    }
    return n;
  });

  const [draft, setDraft] = useState('');

  useEffect(() => {
    setDraft('');
  }, [deckId, slideKey]);

  useEffect(() => {
    if (!deckId || !slideKey) return;
    void dispatch(loadPitchDeckSlideStudioLedgerThunk(deckId, slideKey));
  }, [deckId, dispatch, slideKey]);

  const handleSend = useCallback(() => {
    const t = draft.trim();
    if (!deckId || !slideKey || !t || isPosting) return;
    void dispatch(sendPitchDeckSlideStudioMessageThunk(deckId, slideKey, t)).then((code) => {
      if (code === 200) {
        setDraft('');
      }
    });
  }, [deckId, dispatch, draft, isPosting, slideKey]);

  if (!deckId) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>Select a pitch deck to open the slide coach.</p>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <div className={styles.chrome}>
        <div className={styles.chromeLeft}>
          <span className={styles.chromeTitle}>Slide coach</span>
          <span className={styles.chromeMeta}>
            {SLIDE_LABELS[slideKey]} · separate thread per slide
          </span>
        </div>
        <div className={styles.chromeRight}>
          <span className={styles.chromeHint}>Switch slide →</span>
          <div className={styles.miniSegments}>
            {PITCH_DECK_SLIDE_STUDIO_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                className={slideKey === k ? styles.miniSegActive : styles.miniSeg}
                onClick={() => dispatch(PitchDeckBuilderActions.setActiveStudioSlideKey(k))}
              >
                {SLIDE_LABELS[k]}
              </button>
            ))}
          </div>
        </div>
      </div>
      {chatError ? <p className={styles.errorBanner}>{chatError}</p> : null}
      {isLoadingLedger ? <p className={styles.hint}>Loading chat…</p> : null}
      <div className={styles.thread} role="log" aria-live="polite">
        {turns.length === 0 && !isLoadingLedger ? (
          <p className={styles.threadEmpty}>
            Ask for sharper headlines, investor objections, market sizing checks, or rewrite ideas. The
            coach sees this slide&apos;s fields when you send.
          </p>
        ) : null}
        {turns.map((turn) => (
          <div key={turn.exchangeId} className={styles.turnBlock}>
            <div className={styles.userBubble}>
              <span className={styles.bubbleLabel}>You</span>
              <p className={styles.bubbleText}>{turn.userContent}</p>
            </div>
            <div className={styles.assistantBubble}>
              <span className={styles.bubbleLabel}>Coach</span>
              <p className={styles.bubbleText}>{turn.assistantContent}</p>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.composer}>
        {selectedClipCount > 0 ? (
          <p className={styles.attachHint}>
            {selectedClipCount} YouTube clip{selectedClipCount === 1 ? '' : 's'} attached from the builder
            panel (sent with your next message only).
          </p>
        ) : null}
        <textarea
          className={styles.composerInput}
          rows={3}
          value={draft}
          disabled={isPosting}
          placeholder="Message the coach…"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <div className={styles.composerActions}>
          <span className={styles.composerHint}>⌘/Ctrl + Enter to send</span>
          <button
            type="button"
            className={styles.sendBtn}
            disabled={isPosting || !draft.trim()}
            onClick={handleSend}
          >
            {isPosting ? 'Sending…' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  root: `
    flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white
  `,
  empty: `
    flex flex-1 items-center justify-center p-6
  `,
  emptyText: `
    text-sm text-gray-500 text-center max-w-sm
  `,
  chrome: `
    shrink-0 space-y-2 border-b border-gray-100 bg-gray-50 px-3 py-3
    max-lg:flex max-lg:flex-col max-lg:gap-2
    lg:flex lg:flex-row lg:items-start lg:justify-between lg:gap-3
  `,
  chromeLeft: `flex min-w-0 flex-col gap-0.5`,
  chromeTitle: `text-sm font-semibold text-gray-900`,
  chromeMeta: `text-[11px] text-gray-500`,
  chromeRight: `
    flex min-w-0 flex-col items-stretch gap-1.5
    lg:max-w-[58%] lg:items-end
  `,
  chromeHint: `hidden text-[10px] uppercase tracking-wide text-gray-400 lg:block`,
  miniSegments: `flex flex-wrap justify-end gap-1`,
  miniSeg: `
    rounded-full border border-gray-300 bg-white px-2 py-0.5 text-[10px] font-medium text-gray-600
    hover:border-gray-400 hover:bg-gray-50
  `,
  miniSegActive: `
    rounded-full border border-blue-300 bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-800
  `,
  errorBanner: `
    shrink-0 border-b border-red-100 bg-red-50 px-3 py-2 text-xs text-red-800
  `,
  hint: `shrink-0 px-3 py-2 text-xs text-gray-500`,
  thread: `
    flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-3 py-3
  `,
  threadEmpty: `text-sm text-gray-500`,
  turnBlock: `flex flex-col gap-2`,
  userBubble: `rounded-lg border border-gray-200 bg-white px-3 py-2`,
  assistantBubble: `rounded-lg border border-blue-100 bg-blue-50/60 px-3 py-2`,
  bubbleLabel: `text-[10px] font-semibold uppercase tracking-wide text-gray-500`,
  bubbleText: `mt-1 whitespace-pre-wrap text-sm text-gray-800`,
  composer: `
    shrink-0 border-t border-gray-100 bg-white px-3 py-3
  `,
  attachHint: `
    mb-2 rounded-md border border-blue-100 bg-blue-50/50 px-2 py-1.5 text-[11px] text-blue-900
  `,
  composerInput: `
    w-full resize-none rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900
    placeholder:text-gray-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400
    disabled:opacity-60
  `,
  composerActions: `mt-2 flex items-center justify-between gap-2`,
  composerHint: `text-[11px] text-gray-400`,
  sendBtn: `
    rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white
    hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50
  `,
};
