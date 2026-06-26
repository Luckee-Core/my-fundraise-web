import { requestApi } from '@/api/_shared/request-api';
import type { ApiResult } from '@/api/_shared/types';

type GenerateGraphicTsxAccepted = {
  accepted: true;
  graphicId: string;
};

/**
 * POST — queue Cursor TSX generation (202).
 */
export const generateGraphicTsx = async (
  apiBaseUrl: string,
  graphicId: string,
  creativeBrief?: string,
  userId?: string,
): Promise<ApiResult<GenerateGraphicTsxAccepted>> => {
  const url = `${apiBaseUrl}/api/data/graphics/${encodeURIComponent(graphicId)}/generate-tsx`;
  const body: Record<string, string> = {};
  if (creativeBrief) body.creativeBrief = creativeBrief;
  if (userId) body.userId = userId;
  return requestApi<GenerateGraphicTsxAccepted>(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
};
