/**
 * Pipeline status for an investor record (stored as the same string keys in the API).
 */
export const INVESTOR_STATUSES = [
  'not_contacted',
  'contacted',
  'contacted_lost',
  'intro',
] as const;

export type InvestorStatus = (typeof INVESTOR_STATUSES)[number];

export const DEFAULT_INVESTOR_STATUS: InvestorStatus = 'not_contacted';

export type Investor = {
  id: string;
  name: string;
  firm: string;
  status: InvestorStatus;
  thesisNotes: string;
  stageFocus: string;
  firmBio: string;
  firmInformation: string;
  investmentSectors: string;
  typicalCheckSize: string;
  officeAddress: string;
  website: string;
  createdAt: string;
  updatedAt: string;
};

export type InvestorContact = {
  id: string;
  investorId: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
};
