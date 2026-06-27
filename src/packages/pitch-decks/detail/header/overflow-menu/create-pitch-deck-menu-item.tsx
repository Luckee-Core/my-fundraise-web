'use client';

import { useAppDispatch } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import { menuItemStyles } from './item-styles';

export const CreatePitchDeckMenuItem = () => {
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(PitchDeckBuilderActions.setBuilderOverflowMenuOpen(false));
    dispatch(PitchDeckBuilderActions.openCreateModal());
  };

  return (
    <button type="button" className={menuItemStyles.item} role="menuitem" onClick={handleClick}>
      <span className={menuItemStyles.itemTitle}>Create pitch deck</span>
      <span className={menuItemStyles.itemDesc}>Start a new deck with 12 default slide templates.</span>
    </button>
  );
};
