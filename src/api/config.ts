import { API_CONFIG, getExpressApiBaseUrl } from '@/config/api';

export { API_CONFIG, getExpressApiBaseUrl, getApiUrl } from '@/config/api';

/** @deprecated Use `getExpressApiBaseUrl()` — kept for legacy imports. */
export const getApiBaseUrl = (): string => getExpressApiBaseUrl();

/** @deprecated Use `getExpressApiBaseUrl()` */
export const API_BASE_URL = API_CONFIG.SERVER_URL;
