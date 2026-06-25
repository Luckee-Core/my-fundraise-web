'use client';

import { useAppDispatch } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import { menuItemStyles } from './item-styles';

/**
 * Opens the create pitch deck modal from the overflow menu.
 */
export const CreatePitchDeckMenuItem = () => {
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(PitchDeckBuilderActions.setBuilderOverflowMenuOpen(false));
    dispatch(PitchDeckBuilderActions.openCreateModal());
  };

  return (
    <button type="button" className={menuItemStyles.item} role="menuitem" onClick={handleClick}>
      <span className={menuItemStyles.itemTitle}>Create pitch deck</span>
      <span className={menuItemStyles.itemDesc}>Start a new deck with default slide shells.</span>
    </button>
  );
};
