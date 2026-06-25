'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import { createPitchDeckVersionThunk } from '@/store/thunks';
import { menuItemStyles } from './item-styles';

/**
 * Creates a new version of the active pitch deck from the overflow menu.
 */
export const CreateNewVersionMenuItem = () => {
  const dispatch = useAppDispatch();
  const currentPitchDeck = useAppSelector((s) => s.currentPitchDeck);
  const disabled = !currentPitchDeck;

  const handleClick = async () => {
    dispatch(PitchDeckBuilderActions.setBuilderOverflowMenuOpen(false));
    if (!currentPitchDeck) return;
    await dispatch(createPitchDeckVersionThunk());
  };

  return (
    <button
      type="button"
      className={menuItemStyles.item}
      role="menuitem"
      disabled={disabled}
      onClick={() => void handleClick()}
    >
      <span className={menuItemStyles.itemTitle}>Create new version</span>
      <span className={menuItemStyles.itemDesc}>
        Fork the current deck into a new version row (same lineage).
      </span>
    </button>
  );
};
