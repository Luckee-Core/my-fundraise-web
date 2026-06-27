'use client';

import { useAppDispatch } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import { CreateNewVersionMenuItem } from './create-new-version-menu-item';
import { CreatePitchDeckMenuItem } from './create-pitch-deck-menu-item';

export const PitchDeckDetailOverflowMenu = () => {
  return (
    <div className={styles.menu} role="menu">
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
