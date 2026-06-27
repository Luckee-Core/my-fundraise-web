import type { IntroPitchDeckSlideKey } from '@/model/pitch-deck';
import { getIntroSlideKeyFromLuckeeCodeSlideFolderName } from './get-intro-slide-key-from-luckee-code-slide-folder-name';

/**
 * Reads a directory upload (`webkitdirectory`) or flat multi-file pick and
 * extracts `index.tsx` sources keyed by intro slide, matching repo layout
 * like `.../cover/index.tsx`, `.../how-it-works/index.tsx`.
 */
export const parseIntroDeckTsxFilesFromFileList = async (
  files: readonly File[],
): Promise<Partial<Record<IntroPitchDeckSlideKey, string>>> => {
  const out: Partial<Record<IntroPitchDeckSlideKey, string>> = {};
  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.tsx')) {
      continue;
    }
    const rel = (file.webkitRelativePath || file.name).replace(/\\/g, '/');
    const lower = rel.toLowerCase();
    if (!lower.endsWith('/index.tsx') && lower !== 'index.tsx') {
      continue;
    }
    const segments = rel.split('/');
    if (segments.length < 2) {
      continue;
    }
    const folder = segments[segments.length - 2] ?? '';
    const key = getIntroSlideKeyFromLuckeeCodeSlideFolderName(folder);
    if (!key) {
      continue;
    }
    out[key] = await file.text();
  }
  return out;
};
