import { LandingSectionLabel } from '../section-label';
import { LANDING_FEATURES, LANDING_FEATURES_HEADING } from '../content/landing-content';
import { LandingInvestorsMockCard } from './investors-mock-card';

/**
 * 01 Features — three one-line feature cards beside the investors mock.
 */
export const LandingFeatures = () => {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.inner}>
        <LandingSectionLabel number="01" label="Features" />
        <h2 className={styles.heading}>{LANDING_FEATURES_HEADING}</h2>
        <div className={styles.grid}>
          <div className={styles.cards}>
            {LANDING_FEATURES.map((feature) => (
              <article key={feature.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardBody}>{feature.body}</p>
              </article>
            ))}
          </div>
          <div className={styles.mock}>
            <LandingInvestorsMockCard />
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: `border-b border-border`,
  inner: `
    mx-auto max-w-7xl px-5 py-20
    sm:px-8
    md:py-28
  `,
  heading: `
    mt-8 text-3xl font-semibold tracking-tight
    md:text-4xl
  `,
  grid: `
    mt-10 grid items-start gap-10
    md:grid-cols-12
  `,
  cards: `
    space-y-4
    md:col-span-5
  `,
  card: `rounded-xl border border-border bg-card p-6`,
  cardTitle: `font-semibold`,
  cardBody: `mt-1 text-sm text-muted-foreground`,
  mock: `md:col-span-7`,
} as const;
