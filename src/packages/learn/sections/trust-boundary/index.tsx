import { LEARN_SECRET_ROWS, LEARN_TRUST_POINTS } from '../../content/learn-content';
import { learnStyles } from '../../learn-styles';

/**
 * Trust boundary — auth model, secrets, and TSX preview risk.
 */
export const LearnTrustSection = () => (
  <section id="trust-boundary" className={learnStyles.section}>
    <h2 className={learnStyles.h2}>Trust boundary</h2>
    <ul className={learnStyles.ul}>
      {LEARN_TRUST_POINTS.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
    <h3 className={learnStyles.h3}>Where secrets live</h3>
    <div className={learnStyles.tableWrap}>
      <table className={learnStyles.table}>
        <thead>
          <tr>
            <th className={learnStyles.th}>Secret</th>
            <th className={learnStyles.th}>Allowed</th>
            <th className={learnStyles.th}>Never</th>
          </tr>
        </thead>
        <tbody>
          {LEARN_SECRET_ROWS.map((row) => (
            <tr key={row.secret}>
              <td className={learnStyles.td}>
                <code className={learnStyles.code}>{row.secret}</code>
              </td>
              <td className={learnStyles.td}>{row.allowed}</td>
              <td className={learnStyles.td}>{row.never}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
