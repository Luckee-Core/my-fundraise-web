import { requestApi } from '@/api/_shared/request-api';
import type { ApiResult } from '@/api/_shared/types';
import type { Graphic } from './types';

/**
 * GET — list all graphics.
 */
export const listGraphics = async (apiBaseUrl: string): Promise<ApiResult<Graphic[]>> => {
  const url = `${apiBaseUrl}/api/data/graphics`;
  return requestApi<Graphic[]>(url, { method: 'GET' });
};
