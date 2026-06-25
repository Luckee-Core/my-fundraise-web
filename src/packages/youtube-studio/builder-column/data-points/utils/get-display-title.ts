/**
 * First non-empty line of content, trimmed (full line, never truncated).
 */
export const getTranscriptDataPointTitle = (content: string): string => {
  const trimmed = content.trim();
  if (!trimmed) return 'Untitled';
  const firstLine = trimmed.split(/\r?\n/).find((line) => line.trim().length > 0) ?? trimmed;
  return firstLine.trim();
};
