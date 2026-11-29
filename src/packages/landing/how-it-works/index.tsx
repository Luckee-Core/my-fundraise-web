import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LandingSectionLabel } from '../section-label';
import {
  LANDING_HOW_HEADING,
  LANDING_HOW_LINK,
  LANDING_HOW_STEPS,
  LEARN_SETUP_PATH,
} from '../content/landing-content';

/**
 * 02 How it works — three one-line steps; details live on /learn#setup.
 */
export const LandingHowItWorks = () => {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.inner}>
        <LandingSectionLabel number="02" label="How it works" />
        <h2 className={styles.heading}>{LANDING_HOW_HEADING}</h2>
        <ol className={styles.grid}>
          {LANDING_HOW_STEPS.map((step, index) => (
            <li key={step} className={styles.card}>
              <p className={styles.stepNum}>0{index + 1}</p>
              <p className={styles.stepText}>{step}</p>
            </li>
          ))}
        </ol>
        <Link href={LEARN_SETUP_PATH} className={styles.link}>
          {LANDING_HOW_LINK} <ArrowRight className={styles.linkIcon} />
        </Link>
      </div>
    </section>
  );
};

const styles = {
  section: `border-b border-border bg-secondary`,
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
    mt-10 grid gap-4
    md:grid-cols-3
  `,
  card: `rounded-xl border border-border bg-card p-6`,
  stepNum: `kicker`,
  stepText: `mt-2 font-semibold`,
  link: `
    mt-8 inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-primary
    hover:text-primary-hover
  `,
  linkIcon: `h-4 w-4`,
} as const;
