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

export type CreateInvestorContactBody = {
  investorId: string;
  name: string;
  email: string;
  role?: string | null;
};

export const createInvestorContact = async (
  body: CreateInvestorContactBody
): Promise<ApiResponse<InvestorContact>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/investor-contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      console.error('❌ createInvestorContact non-JSON response:', text.substring(0, 200));
      return { success: false, error: 'Invalid response' };
    }

    const payload = await response.json();
    if (!response.ok) {
      return {
        success: false,
        error: payload?.error || payload?.message || 'Failed to create contact',
      };
    }

    const row = (payload?.data ?? payload) as InvestorContactApiRow | undefined;
    if (!row || typeof row.id !== 'string') {
      return { success: false, error: 'Invalid response' };
    }
    return { success: true, data: toInvestorContact(row) };
  } catch (error: unknown) {
    console.error('❌ createInvestorContact error:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Failed to create contact' };
  }
};
