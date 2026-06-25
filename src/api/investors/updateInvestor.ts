import { API_CONFIG } from '@/config/api';
import type { Investor, InvestorStatus } from '@/model/investor';
import type { ApiResponse } from '../types';
import { mapInvestorFromApiRow, type InvestorApiRow } from './map-investor-from-api-row';

export type UpdateInvestorBody = {
  name?: string;
  firm?: string | null;
  status?: InvestorStatus;
  thesisNotes?: string | null;
  stageFocus?: string | null;
  firmBio?: string | null;
  firmInformation?: string | null;
  investmentSectors?: string | null;
  typicalCheckSize?: string | null;
  officeAddress?: string | null;
  website?: string | null;
};

export const updateInvestor = async (
  id: string,
  body: UpdateInvestorBody
): Promise<ApiResponse<Investor>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/investors/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || payload?.message || 'Failed to update investor' };
    }
    const row = payload?.data as InvestorApiRow | undefined;
    if (!row) {
      return { success: false, error: 'Invalid response' };
    }
    return { success: true, data: mapInvestorFromApiRow(row) };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to update investor' };
  }
};
