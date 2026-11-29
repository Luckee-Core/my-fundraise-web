'use client';

import { INVESTOR_DISCOVERY_INVESTOR_TYPE_LABELS, type InvestorCandidate } from '@/model/investor-discovery';
import { useAppDispatch, useAppSelector } from '@/store';
import { reviewInvestorCandidateThunk } from '@/store/thunks/investor-discovery';

type DiscoveryCandidateRowProps = {
  candidate: InvestorCandidate;
};

const fitClass = (score: number | null): string => {
  if (score === null) return 'text-gray-400';
  if (score >= 75) return 'font-semibold text-green-700';
  if (score >= 50) return 'font-semibold text-amber-700';
  return 'text-gray-500';
};

export const DiscoveryCandidateRow = ({ candidate }: DiscoveryCandidateRowProps) => {
  const dispatch = useAppDispatch();
  const builder = useAppSelector((state) => state.investorDiscoveryBuilder);
  const isBusy = builder.reviewingCandidateId === candidate.id;
  const focus = [candidate.stages.join(', '), candidate.sectors.join(', '), candidate.checkSize, candidate.location]
    .filter(Boolean)
    .join(' · ');

  return (
    <tr className={styles.row}>
      <td className={`${styles.tdRight} ${fitClass(candidate.fitScore)}`}>{candidate.fitScore ?? '—'}</td>
      <td className={styles.td}>
        <div className={styles.name}>
          {candidate.website ? (
            <a href={candidate.website} target="_blank" rel="noopener noreferrer" className={styles.link}>
              {candidate.name}
            </a>
          ) : (
            candidate.name
          )}
        </div>
        <div className={styles.meta}>
          {INVESTOR_DISCOVERY_INVESTOR_TYPE_LABELS[candidate.investorType]}
          {candidate.firm && candidate.firm !== candidate.name ? ` · ${candidate.firm}` : ''}
          {candidate.mentionCount > 1 ? ` · ${candidate.mentionCount} mentions` : ''}
        </div>
        {candidate.people.length ? (
          <div className={styles.meta}>{candidate.people.slice(0, 4).map((p) => p.name).join(', ')}</div>
        ) : null}
        {candidate.matchedInvestorId && candidate.status === 'new' ? (
          <span className={styles.badge}>Already in pipeline</span>
        ) : null}
      </td>
      <td className={styles.tdMuted}>{focus || '—'}</td>
      <td className={styles.td}>
        <ul className={styles.quotes}>
          {candidate.sources.slice(0, 2).map((source) => (
            <li key={source.id} className={styles.quote}>
              “{source.quote}”
              {source.pageUrl ? (
                <a href={source.pageUrl} target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                  source
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </td>
      <td className={styles.tdRight}>
        {candidate.status === 'new' ? (
          <div className={styles.actions}>
            <button
              type="button"
              disabled={isBusy}
              className={styles.accept}
              onClick={() => {
                void dispatch(reviewInvestorCandidateThunk(candidate.id, 'accept'));
              }}
            >
              {candidate.matchedInvestorId ? 'Merge' : 'Add'}
            </button>
            <button
              type="button"
              disabled={isBusy}
              className={styles.reject}
              onClick={() => {
                void dispatch(reviewInvestorCandidateThunk(candidate.id, 'reject'));
              }}
            >
              Reject
            </button>
          </div>
        ) : (
          <span className={styles.status}>{candidate.status}</span>
        )}
      </td>
    </tr>
  );
};

const styles = {
  row: `
    border-b border-gray-100 align-top
  `,
  td: `
    px-4 py-3 text-gray-700
  `,
  tdMuted: `
    max-w-[16rem] px-4 py-3 text-xs text-gray-600
  `,
  tdRight: `
    px-4 py-3 text-right
  `,
  name: `
    font-medium text-gray-900
  `,
  link: `
    cursor-pointer hover:text-blue-700 hover:underline
  `,
  meta: `
    mt-0.5 text-xs text-gray-500
  `,
  badge: `
    mt-1 inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700
  `,
  quotes: `
    flex max-w-md flex-col gap-1
  `,
  quote: `
    text-xs italic text-gray-600
  `,
  sourceLink: `
    ml-1 cursor-pointer not-italic text-blue-600 hover:underline
  `,
  actions: `
    flex justify-end gap-2
  `,
  accept: `
    cursor-pointer rounded-md bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700
    disabled:cursor-not-allowed disabled:opacity-50
  `,
  reject: `
    cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700
    hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50
  `,
  status: `
    text-xs font-medium capitalize text-gray-500
  `,
};
