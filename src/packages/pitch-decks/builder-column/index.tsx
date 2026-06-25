'use client';

import { useAppSelector } from '@/store';
import { CreatePitchDeckModal } from './CreatePitchDeckModal';
import { PitchDeckSlideStudioBuilderShell } from './slide-shell';
import { PitchDeckStudioBuilderColumnHeader } from './header';
import { PITCH_DECK_STUDIO_SECTIONS } from './studio-sections';
import { PitchDeckTranscriptContextPanel } from './transcript-context-panel';
import { PitchDeckIntroSlideGraphicsPanel } from './intro-slide-graphics-panel';

/**
 * Right pane of Pitch Deck Studio: header (title + ⋯ menu) and slide builder shell.
 */
export const PitchDeckStudioBuilderColumn = () => {
  const currentPitchDeck = useAppSelector((s) => s.currentPitchDeck);

  return (
    <>
      <div className={styles.column}>
        <PitchDeckStudioBuilderColumnHeader />
        <div className={styles.scroll}>
          <PitchDeckTranscriptContextPanel />
          <PitchDeckIntroSlideGraphicsPanel />
          {currentPitchDeck ? (
            <div className={styles.shellGrow}>
              <PitchDeckSlideStudioBuilderShell
                sections={PITCH_DECK_STUDIO_SECTIONS}
                slideNumberOffset={0}
              />
            </div>
          ) : (
            <div className={styles.empty}>
              <p className={styles.emptyText}>
                No deck loaded yet. Open the ⋯ menu and choose{' '}
                <span className={styles.emptyEm}>Create pitch deck</span>.
              </p>
            </div>
          )}
        </div>
      </div>
      <CreatePitchDeckModal />
    </>
  );
};

const styles = {
  column: `
    flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg bg-zinc-50
  `,
  scroll: `
    flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-y-contain
  `,
  shellGrow: `
    flex min-h-0 min-w-0 flex-1 flex-col
  `,
  empty: `
    flex flex-1 items-center justify-center px-4 py-12
  `,
  emptyText: `
    max-w-sm text-center text-sm text-gray-600
  `,
  emptyEm: `font-semibold text-gray-800`,
} as const;
