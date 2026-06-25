import { API_CONFIG } from '@/config/api';
import type { Investor } from '@/model/investor';
import type { ApiResponse } from '../types';
import { mapInvestorFromApiRow, type InvestorApiRow } from './map-investor-from-api-row';

export const getAllInvestors = async (): Promise<ApiResponse<Investor[]>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/investors`);
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to get investors' };
    }

    const rows = Array.isArray(payload?.data) ? (payload.data as InvestorApiRow[]) : [];
    return { success: true, data: rows.map(mapInvestorFromApiRow) };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to get investors' };
  }
};
