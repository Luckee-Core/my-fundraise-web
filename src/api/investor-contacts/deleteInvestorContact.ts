import { API_CONFIG } from '@/config/api';
import type { ApiResponse } from '../types';

export const deleteInvestorContact = async (id: string): Promise<ApiResponse<void>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/investor-contacts/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: payload?.error || payload?.message || 'Failed to delete contact' };
    }
    return { success: true, data: undefined };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to delete contact' };
  }
};
