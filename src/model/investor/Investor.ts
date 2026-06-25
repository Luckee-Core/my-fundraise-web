import type { InvestorStatus } from './InvestorStatus';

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
