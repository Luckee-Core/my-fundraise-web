const LOCAL_DEV_API_BASE_URL = "http://localhost:3009";

/**
 * Returns a normalized API base URL (no trailing slash).
 */
const normalizeApiBaseUrl = (rawValue?: string): string => {
  if (!rawValue || !rawValue.trim()) {
    return LOCAL_DEV_API_BASE_URL;
  }

  const trimmed = rawValue.trim();
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return withProtocol.replace(/\/+$/, "");
};

/**
 * Express API base URL. Set `NEXT_PUBLIC_API_URL` in `.env`.
 */
export const getApiBaseUrl = (): string =>
  normalizeApiBaseUrl(
    typeof process !== "undefined" ? process.env.NEXT_PUBLIC_API_URL : undefined,
  );

/** @deprecated Use `getApiBaseUrl()` — kept for city-nonprofits graphics port. */
export const API_BASE_URL = getApiBaseUrl();
