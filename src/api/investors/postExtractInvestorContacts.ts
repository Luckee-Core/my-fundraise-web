import { API_CONFIG } from '@/config/api';
import type { ApiResponse } from '../types';

export type InvestorContactExtractionRow = {
  name: string;
  email: string;
  role: string | null;
};

export type InvestorContactSheetExtraction = {
  contacts: InvestorContactExtractionRow[];
};

export type ExtractInvestorContactsResponse = {
  extraction: InvestorContactSheetExtraction;
  requestId: string;
  responseId: string;
  exchangeId: string;
};

export type PostExtractInvestorContactsInput = {
  investorId: string;
  userId: string;
  textBlob: string;
};

export const postExtractInvestorContacts = async (
  input: PostExtractInvestorContactsInput,
): Promise<ApiResponse<ExtractInvestorContactsResponse>> => {
  try {
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/investor-extract/${encodeURIComponent(input.investorId)}/extract-contacts`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: input.userId, textBlob: input.textBlob }),
      },
    );
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      console.error('❌ postExtractInvestorContacts non-JSON:', text.substring(0, 200));
      return { success: false, error: 'Invalid response' };
    }
    const payload = await response.json();
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to extract contacts' };
    }
    const data = payload?.data as ExtractInvestorContactsResponse | undefined;
    if (!data?.extraction) {
      return { success: false, error: 'Invalid response' };
    }
    return { success: true, data };
  } catch (error: unknown) {
    console.error('❌ postExtractInvestorContacts:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Failed to extract contacts' };
  }
};
