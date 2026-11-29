'use client';

import { useAppSelector } from '@/store';

const KIND_LABELS = { ranked_list: 'List', local: 'Local', fit: 'Fit' } as const;

/** Google searches sent for the open run, with result counts. */
export const DiscoveryQueries = () => {
  const current = useAppSelector((state) => state.currentInvestorDiscoveryRun);
  const queries = current?.queries ?? [];

  return (
    <section className={styles.card}>
      <h2 className={styles.heading}>Google searches ({queries.length})</h2>
      {queries.length === 0 ? (
        <p className={styles.muted}>Searches appear here as they run.</p>
      ) : (
        <ul className={styles.list}>
          {queries.map((query) => (
            <li key={query.id} className={styles.item}>
              <span className={styles.kind}>{KIND_LABELS[query.queryKind]}</span>
              <span className={styles.text}>{query.queryText}</span>
              <span className={query.status === 'failed' ? styles.failed : styles.count}>
                {query.status === 'completed' ? `${query.resultCount} links` : query.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

const styles = {
  card: `
    rounded-lg border border-gray-200 bg-white p-5
  `,
  heading: `
    mb-3 text-sm font-semibold uppercase tracking-wide text-gray-600
  `,
  muted: `
    text-sm text-gray-500
  `,
  list: `
    flex flex-col gap-2
  `,
  item: `
    flex items-center gap-2 text-sm
  `,
  kind: `
    w-12 shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-center text-xs text-gray-600
  `,
  text: `
    min-w-0 flex-1 truncate text-gray-800
  `,
  count: `
    shrink-0 text-xs text-gray-500
  `,
  failed: `
    shrink-0 text-xs text-red-600
  `,
};
