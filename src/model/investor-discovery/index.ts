/**
 * Investor discovery domain types (express `/api/investor-discovery`, storage ADR 014).
 */

export const INVESTOR_DISCOVERY_INVESTOR_TYPES = [
  'vc',
  'angel',
  'angel_group',
  'accelerator',
  'corporate_vc',
  'family_office',
] as const;

export type InvestorDiscoveryInvestorType = (typeof INVESTOR_DISCOVERY_INVESTOR_TYPES)[number] | 'unknown';

export const INVESTOR_DISCOVERY_INVESTOR_TYPE_LABELS: Record<InvestorDiscoveryInvestorType, string> = {
  vc: 'VC',
  angel: 'Angel',
  angel_group: 'Angel group',
  accelerator: 'Accelerator',
  corporate_vc: 'Corporate VC',
  family_office: 'Family office',
  unknown: 'Unknown',
};

export type InvestorDiscoveryRunStatus =
  | 'pending'
  | 'searching'
  | 'crawling'
  | 'parsing'
  | 'scoring'
  | 'completed'
  | 'failed'
  | 'cancelled';

/** Statuses during which the run is still executing (the detail page polls). */
export const ACTIVE_DISCOVERY_RUN_STATUSES: InvestorDiscoveryRunStatus[] = [
  'pending',
  'searching',
  'crawling',
  'parsing',
  'scoring',
];

export type InvestorDiscoveryStage = 'crawl' | 'parse' | 'fit';

/** `local`: every query names the place and candidates must be tied to it. */
export type InvestorDiscoveryScope = 'local' | 'local_and_national';

export type InvestorDiscoveryRunInputs = {
  location: { city: string; state: string } | null;
  scope?: InvestorDiscoveryScope;
  sectors: string[];
  stages: string[];
  investorTypes: InvestorDiscoveryInvestorType[];
  extraQueries: string[];
};

export type InvestorDiscoveryRun = {
  id: string;
  inputs: InvestorDiscoveryRunInputs;
  businessContextSnapshotId: string | null;
  maxQueries: number;
  resultsPerQuery: number;
  maxPagesPerSite: number;
  status: InvestorDiscoveryRunStatus;
  queryCount: number;
  siteCount: number;
  pageCount: number;
  candidateCount: number;
  costUsd: number;
  errorMessage: string;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
};

export type InvestorDiscoverySearchQuery = {
  id: string;
  queryText: string;
  queryKind: 'ranked_list' | 'local' | 'fit';
  status: 'pending' | 'running' | 'completed' | 'failed';
  resultCount: number;
  errorMessage: string;
};

export type InvestorDiscoverySite = {
  id: string;
  url: string;
  domain: string;
  mentionCount: number;
  siteKind: 'fund_site' | 'article' | 'directory' | 'unknown';
  status: 'pending' | 'crawling' | 'done' | 'failed' | 'skipped';
  skipReason: string;
  errorMessage: string;
};

/** Run plus its queries and sites — the open detail screen (`currentInvestorDiscoveryRun`). */
export type InvestorDiscoveryRunDetail = {
  run: InvestorDiscoveryRun;
  queries: InvestorDiscoverySearchQuery[];
  sites: InvestorDiscoverySite[];
};

export type InvestorCandidateStatus = 'new' | 'accepted' | 'rejected' | 'merged';

export type InvestorCandidateSource = {
  id: string;
  quote: string;
  pageUrl: string | null;
  pageTitle: string | null;
};

export type InvestorCandidate = {
  id: string;
  runId: string;
  name: string;
  investorType: InvestorDiscoveryInvestorType;
  firm: string;
  people: Array<{ name: string; title: string | null }>;
  location: string;
  stages: string[];
  sectors: string[];
  checkSize: string;
  website: string;
  mentionCount: number;
  matchedInvestorId: string | null;
  fitScore: number | null;
  status: InvestorCandidateStatus;
  sources: InvestorCandidateSource[];
};

/** Start-run form draft (`currentInvestorDiscoveryRunDraft`, web ADR 012). Lists are comma/line separated text. */
export type InvestorDiscoveryRunDraft = {
  city: string;
  state: string;
  sectorsText: string;
  stagesText: string;
  investorTypes: InvestorDiscoveryInvestorType[];
  includeNational: boolean;
  extraQueriesText: string;
  maxQueries: number;
  resultsPerQuery: number;
  maxPagesPerSite: number;
};

export const EMPTY_INVESTOR_DISCOVERY_RUN_DRAFT: InvestorDiscoveryRunDraft = {
  city: '',
  state: '',
  sectorsText: '',
  stagesText: 'seed',
  investorTypes: ['vc', 'angel', 'angel_group'],
  includeNational: false,
  extraQueriesText: '',
  maxQueries: 10,
  resultsPerQuery: 20,
  maxPagesPerSite: 5,
};
