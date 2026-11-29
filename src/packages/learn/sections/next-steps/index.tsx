import { LEARN_NEXT_STEPS } from '../../content/learn-content';
import { learnStyles } from '../../learn-styles';

/**
 * Next steps — where to go from here.
 */
export const LearnNextStepsSection = () => (
  <section id="next-steps" className={learnStyles.section}>
    <h2 className={learnStyles.h2}>Next steps</h2>
    <ul className={learnStyles.ul}>
      {LEARN_NEXT_STEPS.map((step) => {
        const external = step.href.startsWith('http');
        return (
          <li key={step.label}>
            <a
              href={step.href}
              className={learnStyles.link}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              {step.label}
            </a>
          </li>
        );
      })}
    </ul>
  </section>
);
