import type { Investor } from '@/model/investor';
import { parseInvestorStatusFromApi } from '@/packages/investors/utils';

export type InvestorApiRow = {
  id: string;
  name: string;
  firm: string | null;
  status?: string | null;
  thesis_notes: string | null;
  stage_focus: string | null;
  firm_bio: string | null;
  firm_information: string | null;
  investment_sectors: string | null;
  typical_check_size: string | null;
  office_address: string | null;
  website: string | null;
  created_at: string;
  updated_at: string;
};

export const mapInvestorFromApiRow = (row: InvestorApiRow): Investor => ({
  id: row.id,
  name: row.name,
  firm: row.firm ?? '',
  status: parseInvestorStatusFromApi(row.status),
  thesisNotes: row.thesis_notes ?? '',
  stageFocus: row.stage_focus ?? '',
  firmBio: row.firm_bio ?? '',
  firmInformation: row.firm_information ?? '',
  investmentSectors: row.investment_sectors ?? '',
  typicalCheckSize: row.typical_check_size ?? '',
  officeAddress: row.office_address ?? '',
  website: row.website ?? '',
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});
