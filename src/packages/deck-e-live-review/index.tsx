'use client';

import { useEffect, useRef, useState } from 'react';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import {
  DECK_E_LIVE_REVIEW_SLIDES,
  DECK_E_SLIDE_CANVAS_HEIGHT_PX,
  DECK_E_SLIDE_CANVAS_WIDTH_PX,
} from './slides';

const CANVAS_W = DECK_E_SLIDE_CANVAS_WIDTH_PX;
const CANVAS_H = DECK_E_SLIDE_CANVAS_HEIGHT_PX;

export const DeckELiveReviewPage = () => {
  const [slideId, setSlideId] = useState(DECK_E_LIVE_REVIEW_SLIDES[0]?.id ?? 'cover');
  const slide = DECK_E_LIVE_REVIEW_SLIDES.find((s) => s.id === slideId) ?? DECK_E_LIVE_REVIEW_SLIDES[0];
  const SlideComponent = slide?.Component ?? DECK_E_LIVE_REVIEW_SLIDES[0].Component;
  const activeIndex = DECK_E_LIVE_REVIEW_SLIDES.findIndex((s) => s.id === slideId);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useRegisterBreadcrumbTrail(() => [{ label: 'Deck E live review' }], []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof ResizeObserver === 'undefined') {
      return;
    }
    const updateScale = () => {
      const availW = host.clientWidth;
      const availH = host.clientHeight;
      if (availW <= 0 || availH <= 0) {
        return;
      }
      setScale(Math.min(availW / CANVAS_W, availH / CANVAS_H, 1));
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
        return;
      }
      const nextIndex = event.key === 'ArrowRight' ? activeIndex + 1 : activeIndex - 1;
      const next = DECK_E_LIVE_REVIEW_SLIDES[nextIndex];
      if (next) {
        setSlideId(next.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const scaledW = Math.max(1, Math.round(CANVAS_W * scale));
  const scaledH = Math.max(1, Math.round(CANVAS_H * scale));

  return (
    <div className={styles.root}>
      <aside className={styles.rail}>
        <div className={styles.railHeader}>
          <h2 className={styles.railTitle}>Deck E</h2>
          <p className={styles.railMeta}>
            {activeIndex + 1} / {DECK_E_LIVE_REVIEW_SLIDES.length}
          </p>
        </div>
        <ul className={styles.railList}>
          {DECK_E_LIVE_REVIEW_SLIDES.map((s, index) => {
            const active = s.id === slideId;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  className={active ? styles.railItemActive : styles.railItem}
                  onClick={() => setSlideId(s.id)}
                >
                  <span className={styles.railNumber}>{index + 1}</span>
                  <span className={styles.railLabel}>{s.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <div className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>Deck E — on-prem install</h1>
          <p className={styles.subtitle}>Your data. Your workflows. Your brain.</p>
        </header>
        <div ref={hostRef} className={styles.stage}>
          <div className={styles.clip} style={{ width: scaledW, height: scaledH }}>
            <div
              className={styles.canvas}
              style={{
                width: CANVAS_W,
                height: CANVAS_H,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            >
              <SlideComponent />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  root: `
    flex min-h-0 flex-1 flex-col gap-4 p-4
    lg:flex-row lg:items-stretch
  `,
  rail: `
    flex min-h-0 w-full shrink-0 flex-col overflow-hidden rounded-sm border border-gray-200 bg-white
    max-lg:max-h-64 lg:w-56 lg:min-w-56
  `,
  railHeader: `flex items-baseline justify-between gap-2 border-b border-gray-200 px-3 py-2`,
  railTitle: `text-xs font-semibold uppercase tracking-wide text-[#FF7C1E]`,
  railMeta: `text-xs font-medium text-gray-500`,
  railList: `flex-1 overflow-y-auto py-1`,
  railItem: `
    flex w-full items-center gap-2 rounded-md px-3 py-2 text-left hover:bg-gray-50
  `,
  railItemActive: `
    flex w-full items-center gap-2 rounded-md bg-orange-50 px-3 py-2 text-left
  `,
  railNumber: `w-5 shrink-0 text-xs font-semibold text-gray-400`,
  railLabel: `truncate text-sm text-gray-900`,
  main: `flex min-h-0 min-w-0 flex-1 flex-col gap-3`,
  header: `shrink-0`,
  title: `text-lg font-semibold text-gray-900`,
  subtitle: `mt-0.5 text-sm text-gray-600`,
  stage: `
    flex min-h-0 flex-1 items-center justify-center overflow-auto rounded-sm border border-gray-200
    bg-gray-100 p-4
  `,
  clip: `relative shrink-0 overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm`,
  canvas: `relative`,
} as const;
