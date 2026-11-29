'use client';

import { describeRunInputs, formatUsd, getRunStatusBadgeClass, getRunStatusLabel } from '@/packages/investor-discovery/utils';
import { useAppSelector } from '@/store';

const STEPS = [
  { status: 'searching', label: 'Search' },
  { status: 'crawling', label: 'Read sites' },
  { status: 'parsing', label: 'Extract' },
  { status: 'scoring', label: 'Score fit' },
] as const;

export const DiscoveryRunSummary = () => {
  const current = useAppSelector((state) => state.currentInvestorDiscoveryRun);
  const builder = useAppSelector((state) => state.investorDiscoveryBuilder);
  if (!current) return null;
  const { run } = current;
  const activeIndex = STEPS.findIndex((step) => step.status === run.status);
  const doneAll = run.status === 'completed';

  const stats = [
    { label: 'Searches', value: run.queryCount },
    { label: 'Sites', value: run.siteCount },
    { label: 'Pages read', value: run.pageCount },
    { label: 'Candidates', value: run.candidateCount },
    { label: 'AI cost', value: formatUsd(run.costUsd) },
  ];

  return (
    <section className={styles.card}>
      <div className={styles.headRow}>
        <div>
          <h1 className={styles.title}>{describeRunInputs(run.inputs)}</h1>
          <p className={styles.subtitle}>
            {run.inputs.investorTypes.length ? run.inputs.investorTypes.join(', ') : 'All investor types'} · up to{' '}
            {run.maxQueries} searches × {run.resultsPerQuery} results · {run.maxPagesPerSite} pages per site
          </p>
        </div>
        <span className={getRunStatusBadgeClass(run.status)}>{getRunStatusLabel(run.status)}</span>
      </div>

      <ol className={styles.steps}>
        {STEPS.map((step, index) => {
          const state = doneAll || (activeIndex !== -1 && index < activeIndex) ? 'done' : index === activeIndex ? 'active' : 'todo';
          return (
            <li key={step.status} className={state === 'done' ? styles.stepDone : state === 'active' ? styles.stepActive : styles.stepTodo}>
              {step.label}
            </li>
          );
        })}
      </ol>

      <dl className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <dt className={styles.statLabel}>{stat.label}</dt>
            <dd className={styles.statValue}>{stat.value}</dd>
          </div>
        ))}
      </dl>

      {run.errorMessage ? <p className={styles.error}>{run.errorMessage}</p> : null}
      {builder.detailError ? <p className={styles.error}>{builder.detailError}</p> : null}
    </section>
  );
};

const styles = {
  card: `
    rounded-lg border border-gray-200 bg-white p-5
  `,
  headRow: `
    flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between
  `,
  title: `
    text-xl font-semibold text-gray-900
  `,
  subtitle: `
    mt-1 text-sm text-gray-600
  `,
  steps: `
    mt-4 flex flex-wrap gap-2
  `,
  stepDone: `
    rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700
  `,
  stepActive: `
    animate-pulse rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700
  `,
  stepTodo: `
    rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500
  `,
  stats: `
    mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5
  `,
  stat: `
    rounded-md bg-gray-50 px-3 py-2
  `,
  statLabel: `
    text-xs text-gray-500
  `,
  statValue: `
    text-lg font-semibold text-gray-900
  `,
  error: `
    mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700
  `,
};
