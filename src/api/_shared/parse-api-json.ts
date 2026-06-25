import type { ApiResponse } from './types';

/**
 * Parses JSON body from a fetch Response into ApiResponse shape.
 */
export const parseApiJson = async <T>(
  response: Response,
): Promise<ApiResponse<T>> => {
  try {
    const json = (await response.json()) as ApiResponse<T>;
    if (typeof json === 'object' && json !== null && 'success' in json) {
      return json;
    }
    return {
      success: response.ok,
      data: json as T,
      error: response.ok ? undefined : `HTTP ${response.status}`,
    };
  } catch {
    return {
      success: false,
      error: `HTTP ${response.status}`,
    };
  }
};
