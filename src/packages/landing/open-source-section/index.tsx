import { ArrowRight } from 'lucide-react';
import { LandingGitHubIcon } from '../github-icon';
import { LandingSectionLabel } from '../section-label';
import {
  LANDING_OPEN_SOURCE_HEADING,
  LANDING_OPEN_SOURCE_LEAD,
  LANDING_REPOS,
} from '../content/landing-content';

/**
 * 03 Open source — one card per repo; unpublished repos render without a link.
 */
export const LandingOpenSourceSection = () => {
  return (
    <section id="open-source" className={styles.section}>
      <div className={styles.inner}>
        <LandingSectionLabel number="03" label="Open source" />
        <h2 className={styles.heading}>{LANDING_OPEN_SOURCE_HEADING}</h2>
        <p className={styles.lead}>{LANDING_OPEN_SOURCE_LEAD}</p>
        <div className={styles.repos}>
          {LANDING_REPOS.map((repo) => {
            const body = (
              <>
                <div className={styles.repoHead}>
                  <span className={styles.repoTag}>{repo.tag}</span>
                  {repo.href ? (
                    <ArrowRight className={styles.repoArrow} />
                  ) : (
                    <span className={styles.repoPending}>Soon</span>
                  )}
                </div>
                <div className={styles.repoNameRow}>
                  <LandingGitHubIcon className={styles.repoIcon} />
                  <span className={styles.repoName}>{repo.name}</span>
                </div>
              </>
            );
            return repo.href ? (
              <a
                key={repo.name}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.repoCardLink}
              >
                {body}
              </a>
            ) : (
              <div key={repo.name} className={styles.repoCard}>
                {body}
              </div>
            );
          })}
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
  lead: `mt-4 text-muted-foreground`,
  repos: `
    mt-10 grid gap-4
    md:grid-cols-3
  `,
  repoCard: `rounded-xl border border-border bg-card p-6`,
  repoCardLink: `
    group cursor-pointer rounded-xl border border-border bg-card p-6 transition-colors
    hover:border-primary/40
  `,
  repoHead: `flex items-center justify-between`,
  repoTag: `
    rounded-full border border-border px-2 py-0.5 text-[11px] uppercase tracking-[0.18em]
    text-muted-foreground
  `,
  repoArrow: `h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors`,
  repoPending: `text-xs text-muted-foreground`,
  repoNameRow: `mt-4 flex min-w-0 items-center gap-2`,
  repoIcon: `h-4 w-4 shrink-0`,
  repoName: `truncate font-mono text-sm`,
} as const;
