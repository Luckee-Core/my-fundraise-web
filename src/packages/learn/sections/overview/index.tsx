import { LEARN_CAPABILITY_ROWS, LEARN_OVERVIEW_PARAGRAPHS } from '../../content/learn-content';
import { learnStyles } from '../../learn-styles';

/**
 * Overview — what the product does and where each capability lives.
 */
export const LearnOverviewSection = () => (
  <section id="overview" className={learnStyles.section}>
    <h2 className={learnStyles.h2}>Overview</h2>
    {LEARN_OVERVIEW_PARAGRAPHS.map((paragraph) => (
      <p key={paragraph} className={learnStyles.p}>
        {paragraph}
      </p>
    ))}
    <div className={learnStyles.tableWrap}>
      <table className={learnStyles.table}>
        <thead>
          <tr>
            <th className={learnStyles.th}>Capability</th>
            <th className={learnStyles.th}>Where in the app</th>
            <th className={learnStyles.th}>Backend</th>
          </tr>
        </thead>
        <tbody>
          {LEARN_CAPABILITY_ROWS.map((row) => (
            <tr key={row.capability}>
              <td className={learnStyles.td}>{row.capability}</td>
              <td className={learnStyles.td}>{row.where}</td>
              <td className={learnStyles.td}>{row.backend}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
