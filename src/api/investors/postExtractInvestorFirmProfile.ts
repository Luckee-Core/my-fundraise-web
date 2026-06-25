import { API_CONFIG } from '@/config/api';
import type { ApiResponse } from '../types';

export type InvestorFirmProfileExtraction = {
  suggestedName: string | null;
  suggestedFirm: string | null;
  firmBio: string | null;
  firmInformation: string | null;
  investmentSectors: string | null;
  stageFocus: string | null;
  typicalCheckSize: string | null;
  officeAddress: string | null;
  thesisNotes: string | null;
  website: string | null;
};

export type ExtractInvestorFirmProfileResponse = {
  extraction: InvestorFirmProfileExtraction;
  requestId: string;
  responseId: string;
  exchangeId: string;
};

export type PostExtractInvestorFirmProfileInput = {
  investorId: string;
  userId: string;
  textBlob: string;
};

export const postExtractInvestorFirmProfile = async (
  input: PostExtractInvestorFirmProfileInput,
): Promise<ApiResponse<ExtractInvestorFirmProfileResponse>> => {
  try {
    const response = await fetch(
      `${API_CONFIG.SERVER_URL}/api/investor-extract/${encodeURIComponent(input.investorId)}/extract-firm-profile`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: input.userId, textBlob: input.textBlob }),
      },
    );
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      console.error('❌ postExtractInvestorFirmProfile non-JSON:', text.substring(0, 200));
      return { success: false, error: 'Invalid response' };
    }
    const payload = await response.json();
    if (!response.ok) {
      return { success: false, error: payload?.error || 'Failed to extract firm profile' };
    }
    const data = payload?.data as ExtractInvestorFirmProfileResponse | undefined;
    if (!data?.extraction) {
      return { success: false, error: 'Invalid response' };
    }
    return { success: true, data };
  } catch (error: unknown) {
    console.error('❌ postExtractInvestorFirmProfile:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Failed to extract firm profile' };
  }
};
