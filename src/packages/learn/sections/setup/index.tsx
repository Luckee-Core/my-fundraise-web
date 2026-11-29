import { LEARN_SETUP_SNIPPET, LEARN_SETUP_STEPS } from '../../content/learn-content';
import { learnStyles } from '../../learn-styles';

/**
 * Setup — migrations, env, and run order.
 */
export const LearnSetupSection = () => (
  <section id="setup" className={learnStyles.section}>
    <h2 className={learnStyles.h2}>Setup</h2>
    <ol className={learnStyles.ol}>
      {LEARN_SETUP_STEPS.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
    <pre className={learnStyles.codeBlock}>{LEARN_SETUP_SNIPPET}</pre>
  </section>
);
