import type {
  InvestorCandidate,
  InvestorDiscoveryRun,
  InvestorDiscoveryRunDetail,
  InvestorDiscoveryRunInputs,
  InvestorDiscoverySearchQuery,
  InvestorDiscoverySite,
} from '@/model/investor-discovery';

/** Express row shapes (snake_case) for `/api/investor-discovery`. */
export type InvestorDiscoveryRunApiRow = {
  id: string;
  inputs: InvestorDiscoveryRunInputs;
  business_context_snapshot_id: string | null;
  max_queries: number;
  results_per_query: number;
  max_pages_per_site: number;
  status: InvestorDiscoveryRun['status'];
  query_count: number;
  site_count: number;
  page_count: number;
  candidate_count: number;
  cost_usd: number;
  error_message: string | null;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
};

type QueryApiRow = {
  id: string;
  query_text: string;
  query_kind: InvestorDiscoverySearchQuery['queryKind'];
  status: InvestorDiscoverySearchQuery['status'];
  result_count: number;
  error_message: string | null;
};

type SiteApiRow = {
  id: string;
  url: string;
  domain: string;
  mention_count: number;
  site_kind: InvestorDiscoverySite['siteKind'];
  status: InvestorDiscoverySite['status'];
  skip_reason: string | null;
  error_message: string | null;
};

export type InvestorDiscoveryRunDetailApiRow = {
  run: InvestorDiscoveryRunApiRow;
  queries: QueryApiRow[];
  sites: SiteApiRow[];
};

export type InvestorCandidateApiRow = {
  id: string;
  run_id: string;
  name: string;
  investor_type: InvestorCandidate['investorType'];
  firm: string | null;
  people: Array<{ name: string; title: string | null }>;
  location: string | null;
  stages: string[];
  sectors: string[];
  check_size: string | null;
  website: string | null;
  mention_count: number;
  matched_investor_id: string | null;
  fit_score: number | null;
  status: InvestorCandidate['status'];
  sources?: Array<{ id: string; quote: string; page_url: string | null; page_title: string | null }>;
};

export const mapInvestorDiscoveryRunFromApiRow = (row: InvestorDiscoveryRunApiRow): InvestorDiscoveryRun => ({
  id: row.id,
  inputs: row.inputs,
  businessContextSnapshotId: row.business_context_snapshot_id,
  maxQueries: row.max_queries,
  resultsPerQuery: row.results_per_query,
  maxPagesPerSite: row.max_pages_per_site,
  status: row.status,
  queryCount: row.query_count,
  siteCount: row.site_count,
  pageCount: row.page_count,
  candidateCount: row.candidate_count,
  costUsd: Number(row.cost_usd ?? 0),
  errorMessage: row.error_message ?? '',
  startedAt: row.started_at,
  completedAt: row.completed_at,
  createdAt: row.created_at,
});

export const mapInvestorDiscoveryRunDetailFromApiRow = (
  row: InvestorDiscoveryRunDetailApiRow,
): InvestorDiscoveryRunDetail => ({
  run: mapInvestorDiscoveryRunFromApiRow(row.run),
  queries: row.queries.map((q) => ({
    id: q.id,
    queryText: q.query_text,
    queryKind: q.query_kind,
    status: q.status,
    resultCount: q.result_count,
    errorMessage: q.error_message ?? '',
  })),
  sites: row.sites.map((s) => ({
    id: s.id,
    url: s.url,
    domain: s.domain,
    mentionCount: s.mention_count,
    siteKind: s.site_kind,
    status: s.status,
    skipReason: s.skip_reason ?? '',
    errorMessage: s.error_message ?? '',
  })),
});

export const mapInvestorCandidateFromApiRow = (row: InvestorCandidateApiRow): InvestorCandidate => ({
  id: row.id,
  runId: row.run_id,
  name: row.name,
  investorType: row.investor_type,
  firm: row.firm ?? '',
  people: row.people ?? [],
  location: row.location ?? '',
  stages: row.stages ?? [],
  sectors: row.sectors ?? [],
  checkSize: row.check_size ?? '',
  website: row.website ?? '',
  mentionCount: row.mention_count,
  matchedInvestorId: row.matched_investor_id,
  fitScore: row.fit_score,
  status: row.status,
  sources: (row.sources ?? []).map((s) => ({
    id: s.id,
    quote: s.quote,
    pageUrl: s.page_url,
    pageTitle: s.page_title,
  })),
});
