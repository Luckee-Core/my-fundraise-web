import { requestApi } from '@/api/_shared/request-api';
import type { ApiResult } from '@/api/_shared/types';
import type { Graphic, UpdateGraphicDetailsInput } from './types';

/**
 * PATCH — update title and canvas dimensions.
 */
export const updateGraphic = async (
  apiBaseUrl: string,
  graphicId: string,
  input: UpdateGraphicDetailsInput,
): Promise<ApiResult<Graphic>> => {
  const url = `${apiBaseUrl}/api/data/graphics/${encodeURIComponent(graphicId)}`;
  return requestApi<Graphic>(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
};
