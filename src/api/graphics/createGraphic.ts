import { requestApi } from '@/api/_shared/request-api';
import type { ApiResult } from '@/api/_shared/types';
import type { CreateGraphicInput, Graphic } from './types';

/**
 * POST — create a graphic row.
 */
export const createGraphic = async (
  apiBaseUrl: string,
  input: CreateGraphicInput,
): Promise<ApiResult<Graphic>> => {
  const url = `${apiBaseUrl}/api/data/graphics`;
  return requestApi<Graphic>(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
};
