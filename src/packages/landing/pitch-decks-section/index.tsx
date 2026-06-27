import { LandingSectionLabel } from '../section-label';
import {
  LANDING_PITCH_DECK_SLIDES,
  LANDING_PITCH_DECKS_HEADING,
  LANDING_PITCH_DECKS_HEADING_ACCENT,
  LANDING_PITCH_DECKS_LEAD,
} from '../content/landing-content';

/**
 * Landing pitch decks section with slide mock.
 */
export const LandingPitchDecksSection = () => {
  return (
    <section id="pitch-decks" className={styles.section}>
      <div className={styles.inner}>
        <LandingSectionLabel number="04" label="Pitch decks" />
        <div className={styles.grid}>
          <div className={styles.copy}>
            <h2 className={styles.heading}>
              {LANDING_PITCH_DECKS_HEADING}{' '}
              <span className={styles.accent}>{LANDING_PITCH_DECKS_HEADING_ACCENT}</span>
            </h2>
            <p className={styles.lead}>{LANDING_PITCH_DECKS_LEAD}</p>
          </div>
          <div className={styles.mock}>
            <div className={styles.card}>
              <div className={styles.cardHead}>Intro deck v2</div>
              {LANDING_PITCH_DECK_SLIDES.map((slide) => (
                <div key={slide.n} className={styles.slideRow}>
                  <span className={styles.slideNum}>{slide.n}</span>
                  <span className={styles.slideTitle}>{slide.title}</span>
                  <span className={styles.slideStatus}>{slide.status}</span>
                </div>
              ))}
            </div>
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
  mock: `md:col-span-7`,
  card: `rounded-xl border border-border bg-card overflow-hidden shadow-sm`,
  cardHead: `px-5 py-3 border-b border-border text-sm font-semibold bg-muted/50`,
  slideRow: `grid grid-cols-[2rem_1fr_auto] gap-3 px-5 py-3 border-b border-border last:border-0 text-sm`,
  slideNum: `text-muted-foreground font-mono`,
  slideTitle: `font-medium`,
  slideStatus: `text-xs text-muted-foreground capitalize`,
};
