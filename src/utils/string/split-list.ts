/** Splits comma- or newline-separated text into trimmed, non-empty, de-duplicated entries. */
export const splitList = (text: string): string[] => [
  ...new Set(
    text
      .split(/[,\n]/)
      .map((entry) => entry.trim())
      .filter(Boolean),
  ),
];
