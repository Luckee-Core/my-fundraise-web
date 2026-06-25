import { parseApiJson } from './parse-api-json';
import type { ApiResult } from './types';

/**
 * Outbound fetch wrapper — never throws; returns success + httpStatus.
 */
export const requestApi = async <T>(
  url: string,
  init?: RequestInit,
): Promise<ApiResult<T>> => {
  try {
    const headers = new Headers(init?.headers ?? undefined);
    if (init?.body && typeof init.body === 'string' && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(url, { ...init, headers });
    const parsed = await parseApiJson<T>(response);
    return {
      ...parsed,
      httpStatus: response.status,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network error';
    return {
      success: false,
      error: message,
      httpStatus: 0,
    };
  }
};
