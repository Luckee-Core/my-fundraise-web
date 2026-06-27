import { getExpressApiBaseUrl } from '@/config/api';
import type { ApiDocsCatalog } from './types';

/**
 * Fetches the API documentation catalog from Express (direct URL).
 */
export const getApiDocsCatalog = async (): Promise<ApiDocsCatalog | null> => {
  try {
    const base = getExpressApiBaseUrl();
    const res = await fetch(`${base}/api-docs.json`);
    const json = (await res.json()) as { success?: boolean; data?: ApiDocsCatalog };
    if (!json.success || !json.data) {
      return null;
    }
    return json.data;
  } catch {
    return null;
  }
};
