import { API_CONFIG } from '@/config/api';
import type { BusinessFact } from '@/model/business-context';
import type { ApiResponse } from '../types';
import { mapBusinessFactFromApiRow, type BusinessFactApiRow } from './map-business-fact-from-api-row';

export const getBusinessFacts = async (
  userId: string,
  sectionId?: string,
): Promise<ApiResponse<BusinessFact[]>> => {
  try {
    const params = new URLSearchParams({ userId });
    if (sectionId) params.set('sectionId', sectionId);
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/data/business-facts?${params.toString()}`,
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to get business facts' };
    }
    const rows = Array.isArray(payload?.data) ? (payload.data as BusinessFactApiRow[]) : [];
    return { success: true, data: rows.map(mapBusinessFactFromApiRow) };
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get business facts',
    };
  }
};

export type UpsertBusinessFactInput = {
  userId: string;
  sectionId: string;
  factKey: string;
  factValue: string;
  sortOrder?: number;
};

export const upsertBusinessFact = async (
  input: UpsertBusinessFactInput,
): Promise<ApiResponse<BusinessFact>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/business-facts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to save fact' };
    }
    return { success: true, data: mapBusinessFactFromApiRow(payload.data as BusinessFactApiRow) };
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to save fact',
    };
  }
};

export const deleteBusinessFact = async (id: string): Promise<ApiResponse<void>> => {
  try {
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/data/business-facts/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to delete fact' };
    }
    return { success: true };
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete fact',
    };
  }
};
