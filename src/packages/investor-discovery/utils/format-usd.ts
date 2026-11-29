/** Formats a small USD amount with cents precision ("$0.42", "<$0.01"). */
export const formatUsd = (value: number): string => {
  if (value > 0 && value < 0.01) return '<$0.01';
  return `$${value.toFixed(2)}`;
};
