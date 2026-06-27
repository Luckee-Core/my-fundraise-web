import { LANDING_INVESTOR_ROWS } from '../../content/landing-content';

const statusLabel = (status: string): string => status.replace(/_/g, ' ');

/**
 * Mock investor pipeline table for landing overview.
 */
export const LandingInvestorsMockCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>Investors</span>
        <span className={styles.badge}>3 firms</span>
      </div>
      <div className={styles.table}>
        <div className={styles.rowHead}>
          <span>Firm</span>
          <span>Status</span>
          <span>Updated</span>
        </div>
        {LANDING_INVESTOR_ROWS.map((row) => (
          <div key={row.name} className={styles.row}>
            <span className={styles.name}>{row.name}</span>
            <span className={styles.status}>{statusLabel(row.status)}</span>
            <span className={styles.updated}>{row.updated}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  card: `rounded-xl border border-border bg-card shadow-sm overflow-hidden`,
  header: `flex items-center justify-between border-b border-border px-5 py-3`,
  title: `text-sm font-semibold`,
  badge: `text-xs text-muted-foreground`,
  table: `text-sm`,
  rowHead: `
    grid grid-cols-3 gap-2 px-5 py-2 text-xs uppercase tracking-wide text-muted-foreground
    border-b border-border bg-muted/50
  `,
  row: `grid grid-cols-3 gap-2 px-5 py-3 border-b border-border last:border-0`,
  name: `font-medium truncate`,
  status: `text-muted-foreground capitalize`,
  updated: `text-muted-foreground text-right`,
};
