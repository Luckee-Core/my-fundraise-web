import { LandingSectionLabel } from '../section-label';
import {
  LANDING_INVESTORS_HEADING,
  LANDING_INVESTORS_HEADING_ACCENT,
  LANDING_INVESTORS_ITEMS,
  LANDING_INVESTORS_LEAD,
} from '../content/landing-content';

/**
 * Landing investors pipeline section.
 */
export const LandingInvestorsSection = () => {
  return (
    <section id="investors" className={styles.section}>
      <div className={styles.inner}>
        <LandingSectionLabel number="02" label="Investors" />
        <div className={styles.grid}>
          <div className={styles.copy}>
            <h2 className={styles.heading}>
              {LANDING_INVESTORS_HEADING}{' '}
              <span className={styles.accent}>{LANDING_INVESTORS_HEADING_ACCENT}</span>
            </h2>
            <p className={styles.lead}>{LANDING_INVESTORS_LEAD}</p>
          </div>
          <div className={styles.cards}>
            {LANDING_INVESTORS_ITEMS.map((item) => (
              <div key={item.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: `border-b border-border bg-muted/30`,
  inner: `mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28`,
  grid: `mt-8 grid gap-12 md:grid-cols-12 md:gap-10 items-start`,
  copy: `md:col-span-5`,
  heading: `text-3xl md:text-4xl font-semibold tracking-tight leading-tight`,
  accent: `text-primary`,
  lead: `mt-5 text-muted-foreground leading-relaxed`,
  cards: `md:col-span-7 space-y-4`,
  card: `rounded-xl border border-border bg-card p-6`,
  cardTitle: `text-sm font-semibold`,
  cardBody: `mt-2 text-sm text-muted-foreground leading-relaxed`,
};
