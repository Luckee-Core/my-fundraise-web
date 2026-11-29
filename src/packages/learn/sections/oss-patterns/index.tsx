import { LEARN_OSS_POINTS } from '../../content/learn-content';
import { learnStyles } from '../../learn-styles';

/**
 * OSS patterns — ADRs, agent rules, license.
 */
export const LearnOssPatternsSection = () => (
  <section id="oss-patterns" className={learnStyles.section}>
    <h2 className={learnStyles.h2}>OSS patterns</h2>
    <ul className={learnStyles.ul}>
      {LEARN_OSS_POINTS.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
    <div className={learnStyles.callout}>
      <p className={learnStyles.calloutTitle}>Using a coding agent?</p>
      <p>
        Start with <code className={learnStyles.code}>.cursor/rules/AGENTS.md</code> (or{' '}
        <code className={learnStyles.code}>CLAUDE.md</code>) in each repo, then the ADR index in{' '}
        <code className={learnStyles.code}>.cursor/architecture/README.md</code>.
      </p>
    </div>
  </section>
);
