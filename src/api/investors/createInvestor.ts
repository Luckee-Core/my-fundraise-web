import { API_CONFIG } from '@/config/api';
import type { Investor, InvestorStatus } from '@/model/investor';
import type { ApiResponse } from '../types';
import { mapInvestorFromApiRow, type InvestorApiRow } from './map-investor-from-api-row';

export type CreateInvestorBody = {
  name: string;
  firm?: string | null;
  status?: InvestorStatus;
  thesisNotes?: string | null;
  stageFocus?: string | null;
  website?: string | null;
};

export const createInvestor = async (body: CreateInvestorBody): Promise<ApiResponse<Investor>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/investors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || payload?.message || 'Failed to create investor' };
    }
    const row = payload?.data as InvestorApiRow | undefined;
    if (!row) {
      return { success: false, error: 'Invalid response' };
    }
    return { success: true, data: mapInvestorFromApiRow(row) };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to create investor' };
  }
};
