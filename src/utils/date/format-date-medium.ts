/**
 * Format ISO timestamp for admin tables (medium date + short time, America/New_York).
 */
const TIME_ZONE = "America/New_York";

export const formatDateMedium = (iso: string): string => {
  if (!iso?.trim()) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};
