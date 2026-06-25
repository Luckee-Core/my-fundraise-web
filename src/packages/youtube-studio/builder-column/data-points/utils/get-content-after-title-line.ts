/**
 * Text after the first non-empty line of `content` (the line used as the card title).
 * Empty when there is only a title line or no content.
 */
export const getContentAfterTitleLine = (content: string): string => {
  const lines = content.split(/\r?\n/);
  let i = 0;
  while (i < lines.length && !lines[i].trim()) {
    i += 1;
  }
  if (i >= lines.length) return '';
  return lines.slice(i + 1).join('\n').trim();
};
