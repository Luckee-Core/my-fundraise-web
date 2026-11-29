import { NewSearchButton } from './buttons/new-search';

export const InvestorDiscoveryHeader = () => (
  <div className={styles.row}>
    <div>
      <h1 className={styles.title}>Investor Discovery</h1>
      <p className={styles.subtitle}>
        Search Google, read investor sites and lists, and score each investor against your business context.
      </p>
    </div>
    <NewSearchButton />
  </div>
);

const styles = {
  row: `
    mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between
  `,
  title: `
    text-xl font-semibold text-gray-900
  `,
  subtitle: `
    mt-1 max-w-2xl text-sm text-gray-600
  `,
};
