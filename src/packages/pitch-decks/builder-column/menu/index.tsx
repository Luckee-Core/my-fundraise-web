'use client';

import { CreateNewVersionMenuItem } from './create-new-version-menu-item';
import { CreatePitchDeckMenuItem } from './create-pitch-deck-menu-item';
import { OpenAiPromptsSlideCoachMenuItem } from './open-ai-prompts-slide-coach-menu-item';
import { OpenYoutubeVideosMenuItem } from './open-youtube-videos-menu-item';

/**
 * Overflow menu for Pitch Deck Studio: navigation and deck actions.
 */
export const PitchDeckBuilderOverflowMenu = () => {
  return (
    <div className={styles.menu} role="menu">
      <OpenYoutubeVideosMenuItem />
      <OpenAiPromptsSlideCoachMenuItem />
      <CreatePitchDeckMenuItem />
      <CreateNewVersionMenuItem />
    </div>
  );
};

const styles = {
  menu: `
    absolute right-0 top-full z-50 mt-1 w-[min(calc(100vw-2rem),22rem)] max-h-[min(70vh,32rem)] overflow-y-auto
    rounded-md border border-gray-200 bg-white py-1 shadow-lg
  `,
} as const;
