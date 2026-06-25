import { requestApi } from '@/api/_shared/request-api';
import type { ApiResult } from '@/api/_shared/types';

type DeleteGraphicData = {
  id: string;
};

/**
 * DELETE — remove a graphic.
 */
export const deleteGraphic = async (
  apiBaseUrl: string,
  graphicId: string,
): Promise<ApiResult<DeleteGraphicData>> => {
  const url = `${apiBaseUrl}/api/data/graphics/${encodeURIComponent(graphicId)}`;
  return requestApi<DeleteGraphicData>(url, { method: 'DELETE' });
};
