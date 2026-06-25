import { API_CONFIG } from '@/config/api';
import type { InvestorContact } from '@/model/investor';
import type { ApiResponse } from '../types';

type InvestorContactApiRow = {
  id: string;
  investor_id?: string;
  investorId?: string;
  name: string;
  email: string;
  role: string | null;
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
  updatedAt?: string;
};

const pickString = (row: InvestorContactApiRow, snake: keyof InvestorContactApiRow, camel: keyof InvestorContactApiRow): string => {
  const a = row[snake];
  const b = row[camel];
  if (typeof a === 'string' && a) {
    return a;
  }
  if (typeof b === 'string' && b) {
    return b;
  }
  return '';
};

/**
 * Maps API rows to the client model. Accepts snake_case or camelCase keys so list GETs stay robust.
 */
const toInvestorContact = (row: InvestorContactApiRow): InvestorContact | null => {
  const investorId = pickString(row, 'investor_id', 'investorId');
  const createdAt = pickString(row, 'created_at', 'createdAt');
  const updatedAt = pickString(row, 'updated_at', 'updatedAt');
  if (!row.id || !investorId || !createdAt || !updatedAt) {
    return null;
  }
  return {
    id: row.id,
    investorId,
    name: row.name,
    email: row.email,
    role: row.role ?? '',
    createdAt,
    updatedAt,
  };
};

/**
 * Normalizes list responses from `/api/data/investor-contacts` (Express may return
 * `{ data: [] }`, a raw array, or `{ rows: [] }`).
 */
const extractInvestorContactRows = (payload: unknown): InvestorContactApiRow[] => {
  if (Array.isArray(payload)) {
    return payload as InvestorContactApiRow[];
  }
  if (!payload || typeof payload !== 'object') {
    return [];
  }
  const p = payload as Record<string, unknown>;
  if (Array.isArray(p.data)) {
    return p.data as InvestorContactApiRow[];
  }
  if (Array.isArray(p.rows)) {
    return p.rows as InvestorContactApiRow[];
  }
  if (Array.isArray(p.contacts)) {
    return p.contacts as InvestorContactApiRow[];
  }
  return [];
};

export const getInvestorContacts = async (investorId?: string): Promise<ApiResponse<InvestorContact[]>> => {
  try {
    const qs = investorId
      ? `?investorId=${encodeURIComponent(investorId)}&investor_id=${encodeURIComponent(investorId)}`
      : '';
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/investor-contacts${qs}`);
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to get investor contacts' };
    }

    const rows = extractInvestorContactRows(payload);
    const data = rows.map(toInvestorContact).filter((c): c is InvestorContact => c !== null);
    return { success: true, data };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to get investor contacts' };
  }
};
