import { LandingSectionLabel } from '../section-label';
import {
  LANDING_GRAPHICS_HEADING,
  LANDING_GRAPHICS_HEADING_ACCENT,
  LANDING_GRAPHICS_ITEMS,
  LANDING_GRAPHICS_LEAD,
  LANDING_GRAPHICS_NOTE,
} from '../content/landing-content';

/**
 * Landing graphics studio section.
 */
export const LandingGraphicsSection = () => {
  return (
    <section id="graphics" className={styles.section}>
      <div className={styles.inner}>
        <LandingSectionLabel number="03" label="Graphics" />
        <h2 className={styles.heading}>
          {LANDING_GRAPHICS_HEADING}{' '}
          <span className={styles.accent}>{LANDING_GRAPHICS_HEADING_ACCENT}</span>
        </h2>
        <p className={styles.lead}>{LANDING_GRAPHICS_LEAD}</p>
        <ul className={styles.list}>
          {LANDING_GRAPHICS_ITEMS.map((item) => (
            <li key={item} className={styles.listItem}>
              <span className={styles.bullet}>→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className={styles.note}>{LANDING_GRAPHICS_NOTE}</p>
      </div>
    </section>
  );
};

const styles = {
  section: `border-b border-border`,
  inner: `mx-auto max-w-7xl px-5 sm:px-8 py-20 md:py-28`,
  heading: `mt-6 max-w-3xl text-3xl md:text-4xl font-semibold tracking-tight leading-tight`,
  accent: `text-primary`,
  lead: `mt-5 max-w-2xl text-muted-foreground leading-relaxed`,
  list: `mt-7 space-y-3 text-sm max-w-xl`,
  listItem: `flex gap-2`,
  bullet: `text-primary mt-0.5`,
  note: `mt-8 max-w-2xl text-xs text-muted-foreground border-l-2 border-border pl-4`,
};
