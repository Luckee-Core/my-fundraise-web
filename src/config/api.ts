import { getApiBaseUrl } from "@/api/config";

export const API_BASE_URL = getApiBaseUrl();

/**
 * Luckee-style API config for investor/pitch-deck APIs ported from luckee-web.
 */
export const API_CONFIG = {
  LOCAL: "http://localhost:3009",
  DEFAULT: getApiBaseUrl(),
  SERVER_URL: getApiBaseUrl(),
} as const;
