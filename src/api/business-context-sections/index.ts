import { API_CONFIG } from '@/config/api';
import type { BusinessContextSection } from '@/model/business-context';
import type { ApiResponse } from '../types';
import {
  mapBusinessContextSectionFromApiRow,
  type BusinessContextSectionApiRow,
} from './map-business-context-section-from-api-row';

export const getBusinessContextSections = async (
  userId: string,
): Promise<ApiResponse<BusinessContextSection[]>> => {
  try {
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/data/business-context-sections?userId=${encodeURIComponent(userId)}`,
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to get business context sections' };
    }
    const rows = Array.isArray(payload?.data)
      ? (payload.data as BusinessContextSectionApiRow[])
      : [];
    return { success: true, data: rows.map(mapBusinessContextSectionFromApiRow) };
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get business context sections',
    };
  }
};

export type CreateBusinessContextSectionInput = {
  userId: string;
  sectionKey: string;
  label: string;
  description?: string | null;
  sortOrder?: number;
};

export const createBusinessContextSection = async (
  input: CreateBusinessContextSectionInput,
): Promise<ApiResponse<BusinessContextSection>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/business-context-sections`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to create section' };
    }
    return {
      success: true,
      data: mapBusinessContextSectionFromApiRow(payload.data as BusinessContextSectionApiRow),
    };
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create section',
    };
  }
};

export const deleteBusinessContextSection = async (id: string): Promise<ApiResponse<void>> => {
  try {
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/data/business-context-sections/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to delete section' };
    }
    return { success: true };
  } catch (error: unknown) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete section',
    };
  }
};
