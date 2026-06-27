/**
 * API Configuration
 * Manages different API endpoints for development and production (Lead Studio pattern).
 */

/** True while `next build` is running (NODE_ENV is production but env vars may be unset). */
const isNextProductionBuildPhase = (): boolean =>
  process.env.NEXT_PHASE === 'phase-production-build';

const isProductionEnvironment = (): boolean => {
  if (typeof window !== 'undefined') {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return false;
    }
  }

  const isVercelProduction = process.env.VERCEL_ENV === 'production';
  const isNodeProduction = process.env.NODE_ENV === 'production';

  return isVercelProduction || isNodeProduction;
};

const getDefaultUrl = (): string => {
  if (isProductionEnvironment() && !isNextProductionBuildPhase()) {
    if (!process.env.NEXT_PUBLIC_API_URL) {
      throw new Error('NEXT_PUBLIC_API_URL must be set in production environment.');
    }
    return process.env.NEXT_PUBLIC_API_URL;
  }

  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
};

const getServerUrl = (): string => {
  const explicit = process.env.NEXT_PUBLIC_SERVER_URL?.trim();
  const fallbackFromApi = process.env.NEXT_PUBLIC_API_URL?.trim();
  const devDefault = 'http://localhost:3009';

  if (isProductionEnvironment() && !isNextProductionBuildPhase()) {
    const url = explicit || fallbackFromApi;
    if (!url) {
      throw new Error(
        'Set NEXT_PUBLIC_SERVER_URL or NEXT_PUBLIC_API_URL to your Express API URL in production.',
      );
    }
    return url;
  }

  return explicit || devDefault;
};

export const API_CONFIG = {
  LOCAL: 'http://localhost:3009',
  DEFAULT: getDefaultUrl(),
  SERVER_URL: getServerUrl(),
} as const;

export type ApiEnvironment = 'local' | 'production';

export const getApiUrl = (environment?: ApiEnvironment): string => {
  if (!environment) {
    return API_CONFIG.DEFAULT;
  }

  if (environment === 'local') {
    return API_CONFIG.LOCAL;
  }

  if (!isNextProductionBuildPhase() && !process.env.NEXT_PUBLIC_API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL must be set for production environment.');
  }

  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
};

/**
 * Express API base URL for browser fetch calls.
 */
export const getExpressApiBaseUrl = (): string => API_CONFIG.SERVER_URL.replace(/\/$/, '');

/** @deprecated Use `getExpressApiBaseUrl()` or `API_CONFIG.SERVER_URL`. */
export const API_BASE_URL = API_CONFIG.SERVER_URL;
