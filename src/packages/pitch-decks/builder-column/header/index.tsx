'use client';

import { useEffect, useRef } from 'react';
import { MoreHorizontal } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import { PitchDeckBuilderOverflowMenu } from '../menu';

const deckTypeLabel = (deckType: string): string =>
  deckType === 'intro_screener' ? 'Intro screener' : 'Investor deep dive';

/**
 * Pitch Deck Studio builder column header: deck title/meta and overflow actions (⋯).
 */
export const PitchDeckStudioBuilderColumnHeader = () => {
  const dispatch = useAppDispatch();
  const currentPitchDeck = useAppSelector((s) => s.currentPitchDeck);
  const deckId = currentPitchDeck?.id;
  const menuOpen = useAppSelector((s) => s.pitchDeckBuilder.isBuilderOverflowMenuOpen);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    dispatch(PitchDeckBuilderActions.setBuilderOverflowMenuOpen(false));
  }, [deckId, dispatch]);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        dispatch(PitchDeckBuilderActions.setBuilderOverflowMenuOpen(false));
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [menuOpen, dispatch]);

  const title = currentPitchDeck?.name ?? 'Pitch Deck Builder';
  const subtitle = currentPitchDeck
    ? `${deckTypeLabel(currentPitchDeck.deckType)} · v${currentPitchDeck.versionNumber} · Slide coach on the left`
    : 'Use the menu to create a deck, or open YouTube videos for transcript context.';

  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>
        <div className={styles.left}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
        <div className={styles.menuWrap} ref={menuRef}>
          <button
            type="button"
            className={styles.menuTrigger}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label="Pitch deck actions"
            onClick={() =>
              dispatch(PitchDeckBuilderActions.setBuilderOverflowMenuOpen(!menuOpen))
            }
          >
            <MoreHorizontal className={styles.menuTriggerIcon} aria-hidden />
          </button>
          {menuOpen ? <PitchDeckBuilderOverflowMenu /> : null}
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrap: `shrink-0 border-b border-gray-200/80 bg-white px-3 py-3`,
  bar: `
    flex flex-wrap items-start justify-between gap-3
  `,
  left: `
    flex min-w-0 flex-1 flex-col gap-1
  `,
  title: `
    text-lg font-semibold text-gray-900
  `,
  subtitle: `
    text-sm text-gray-600
  `,
  menuWrap: `relative shrink-0`,
  menuTrigger: `
    inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-200/90 bg-transparent
    text-gray-700 hover:bg-gray-200/40
  `,
  menuTriggerIcon: `h-4 w-4`,
} as const;
