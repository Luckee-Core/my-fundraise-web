import { API_CONFIG } from '@/config/api';
import type { InvestorContact } from '@/model/investor';
import type { ApiResponse } from '../types';

type InvestorContactApiRow = {
  id: string;
  investor_id: string;
  name: string;
  email: string;
  role: string | null;
  created_at: string;
  updated_at: string;
};

const toInvestorContact = (row: InvestorContactApiRow): InvestorContact => ({
  id: row.id,
  investorId: row.investor_id,
  name: row.name,
  email: row.email,
  role: row.role ?? '',
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export type UpdateInvestorContactBody = {
  name?: string;
  email?: string;
  role?: string | null;
};

export const updateInvestorContact = async (
  id: string,
  body: UpdateInvestorContactBody
): Promise<ApiResponse<InvestorContact>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/investor-contacts/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || payload?.message || 'Failed to update contact' };
    }
    const row = payload?.data as InvestorContactApiRow | undefined;
    if (!row) {
      return { success: false, error: 'Invalid response' };
    }
    return { success: true, data: toInvestorContact(row) };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to update contact' };
  }
};
