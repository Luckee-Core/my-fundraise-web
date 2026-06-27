import type { IntroPitchDeckSlideKey } from '@/model/pitch-deck';

const KEBAB_FOLDER_BY_SLIDE_KEY: Record<IntroPitchDeckSlideKey, string> = {
  cover: 'cover',
  problem: 'problem',
  solution: 'solution',
  how_it_works: 'how-it-works',
  market: 'market',
  go_to_market: 'go-to-market',
  competition: 'competition',
  business_model: 'business-model',
  traction: 'traction',
  team: 'team',
  ask: 'ask',
  back_cover: 'back-cover',
};

/**
 * Maps a `luckee-code/pitch-deck/intro/.../<folder>/index.tsx` folder segment
 * (kebab-case) to an intro slide key, or `null` when unknown.
 */
export const getIntroSlideKeyFromLuckeeCodeSlideFolderName = (
  folderName: string,
): IntroPitchDeckSlideKey | null => {
  const entry = (
    Object.entries(KEBAB_FOLDER_BY_SLIDE_KEY) as [IntroPitchDeckSlideKey, string][]
  ).find(([, kebab]) => kebab === folderName);
  return entry ? entry[0] : null;
};
