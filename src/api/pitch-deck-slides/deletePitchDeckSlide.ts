import { API_CONFIG } from '@/config/api';
import type { ApiResponse } from '../types';

export const deletePitchDeckSlide = async (slideId: string): Promise<ApiResponse<true>> => {
  try {
    const response = await fetch(`${API_CONFIG.SERVER_URL}/api/data/pitch-deck-slides/${slideId}`, {
      method: 'DELETE',
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { success: false, error: data?.error || 'Failed to delete pitch deck slide' };
    }
    return { success: true, data: true };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to delete pitch deck slide' };
  }
};
