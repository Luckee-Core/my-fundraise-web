import {
  LEARN_ARCHITECTURE_DIAGRAM,
  LEARN_ARCHITECTURE_NOTE,
  LEARN_REQUEST_FLOW,
} from '../../content/learn-content';
import { learnStyles } from '../../learn-styles';

/**
 * Architecture — request flow from a screen to Postgres.
 */
export const LearnArchitectureSection = () => (
  <section id="architecture" className={learnStyles.section}>
    <h2 className={learnStyles.h2}>Architecture</h2>
    <pre className={learnStyles.codeBlock}>{LEARN_ARCHITECTURE_DIAGRAM}</pre>
    <h3 className={learnStyles.h3}>One request, end to end</h3>
    <ol className={learnStyles.ol}>
      {LEARN_REQUEST_FLOW.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
    <div className={learnStyles.callout}>
      <p className={learnStyles.calloutTitle}>Operation names are the contract</p>
      <p>{LEARN_ARCHITECTURE_NOTE}</p>
    </div>
  </section>
);
