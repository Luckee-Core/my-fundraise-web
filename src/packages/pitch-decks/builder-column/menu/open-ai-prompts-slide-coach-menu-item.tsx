'use client';

import Link from 'next/link';
import { AI_PROMPT_TYPES } from '@/model/ai-prompt';
import { useAppDispatch } from '@/store';
import { PitchDeckBuilderActions } from '@/store/builders';
import { menuItemStyles } from './item-styles';

const slideCoachPromptsHref = `/settings/ai-prompts?type=${encodeURIComponent(
  AI_PROMPT_TYPES.PITCH_DECK_SLIDE_STUDIO,
)}`;

/**
 * Opens Settings → AI prompts filtered to Pitch Deck slide coach (`pitch_deck_slide_studio`).
 */
export const OpenAiPromptsSlideCoachMenuItem = () => {
  const dispatch = useAppDispatch();

  return (
    <Link
      href={slideCoachPromptsHref}
      className={menuItemStyles.item}
      role="menuitem"
      onClick={() => dispatch(PitchDeckBuilderActions.setBuilderOverflowMenuOpen(false))}
    >
      <span className={menuItemStyles.itemTitle}>AI prompts — slide coach</span>
      <span className={menuItemStyles.itemDesc}>
        Version and activate the system prompt for the left-hand slide coach.
      </span>
    </Link>
  );
};
