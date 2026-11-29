'use client';

import { useMemo } from 'react';
import { useAppSelector } from '@/store';

const KIND_LABELS = { fund_site: 'Fund', article: 'Article', directory: 'Directory', unknown: '—' } as const;

/** Sites found by the searches, most mentioned first, with crawl status. */
export const DiscoverySites = () => {
  const current = useAppSelector((state) => state.currentInvestorDiscoveryRun);
  const sites = useMemo(() => current?.sites ?? [], [current]);
  const counts = useMemo(() => {
    const byStatus: Record<string, number> = {};
    sites.forEach((site) => {
      byStatus[site.status] = (byStatus[site.status] ?? 0) + 1;
    });
    return byStatus;
  }, [sites]);

  return (
    <section className={styles.card}>
      <h2 className={styles.heading}>Sites ({sites.length})</h2>
      <p className={styles.muted}>
        {['done', 'crawling', 'pending', 'failed', 'skipped']
          .filter((status) => counts[status])
          .map((status) => `${counts[status]} ${status}`)
          .join(' · ') || 'Sites appear here after the searches.'}
      </p>
      <ul className={styles.list}>
        {sites.slice(0, 40).map((site) => (
          <li key={site.id} className={styles.item}>
            <span className={styles.kind}>{KIND_LABELS[site.siteKind]}</span>
            <a href={site.url} target="_blank" rel="noopener noreferrer" className={styles.link} title={site.url}>
              {site.domain}
            </a>
            <span
              className={site.status === 'failed' ? styles.failed : styles.status}
              title={site.errorMessage || site.skipReason}
            >
              {site.mentionCount > 1 ? `×${site.mentionCount} · ` : ''}
              {site.status}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

const styles = {
  card: `
    rounded-lg border border-gray-200 bg-white p-5
  `,
  heading: `
    mb-1 text-sm font-semibold uppercase tracking-wide text-gray-600
  `,
  muted: `
    mb-3 text-xs text-gray-500
  `,
  list: `
    flex max-h-96 flex-col gap-1.5 overflow-y-auto
  `,
  item: `
    flex items-center gap-2 text-sm
  `,
  kind: `
    w-16 shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-center text-xs text-gray-600
  `,
  link: `
    min-w-0 flex-1 cursor-pointer truncate text-gray-800 hover:text-blue-700 hover:underline
  `,
  status: `
    shrink-0 text-xs text-gray-500
  `,
  failed: `
    shrink-0 text-xs text-red-600
  `,
};
