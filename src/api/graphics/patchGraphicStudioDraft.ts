import { requestApi } from '@/api/_shared/request-api';
import type { ApiResult } from '@/api/_shared/types';
import type { Graphic, PatchGraphicStudioDraftInput } from './types';

/**
 * PATCH — save TSX studio draft.
 */
export const patchGraphicStudioDraft = async (
  apiBaseUrl: string,
  graphicId: string,
  input: PatchGraphicStudioDraftInput,
): Promise<ApiResult<Graphic>> => {
  const url = `${apiBaseUrl}/api/data/graphics/${encodeURIComponent(graphicId)}/studio-draft`;
  return requestApi<Graphic>(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
};
