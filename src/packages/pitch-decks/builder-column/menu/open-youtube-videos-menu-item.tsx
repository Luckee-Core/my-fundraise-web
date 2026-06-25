'use client';

import Link from 'next/link';
import { useAppDispatch } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import { menuItemStyles } from './item-styles';

/**
 * Navigates to YouTube videos (knowledge base) from the builder overflow menu.
 */
export const OpenYoutubeVideosMenuItem = () => {
  const dispatch = useAppDispatch();

  return (
    <Link
      href="/youtube-videos"
      className={menuItemStyles.item}
      role="menuitem"
      onClick={() => dispatch(PitchDeckBuilderActions.setBuilderOverflowMenuOpen(false))}
    >
      <span className={menuItemStyles.itemTitle}>Open YouTube videos</span>
      <span className={menuItemStyles.itemDesc}>Jump to transcript library and knowledge workbench.</span>
    </Link>
  );
};
