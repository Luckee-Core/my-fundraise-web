import { API_CONFIG } from '@/config/api';
import type { Investor } from '@/model/investor';
import type { ApiResponse } from '../types';
import { mapInvestorFromApiRow, type InvestorApiRow } from './map-investor-from-api-row';

export const getInvestorById = async (id: string): Promise<ApiResponse<Investor>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/investors/${encodeURIComponent(id)}`);
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to get investor' };
    }
    const row = payload?.data as InvestorApiRow | undefined;
    if (!row) {
      return { success: false, error: 'Invalid response' };
    }
    return { success: true, data: mapInvestorFromApiRow(row) };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to get investor' };
  }
};
