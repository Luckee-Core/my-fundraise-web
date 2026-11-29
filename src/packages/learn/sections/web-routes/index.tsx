import { LEARN_ROUTE_ROWS } from '../../content/learn-content';
import { learnStyles } from '../../learn-styles';

/**
 * Web routes — every page in my-fundraise-web.
 */
export const LearnWebRoutesSection = () => (
  <section id="web-routes" className={learnStyles.section}>
    <h2 className={learnStyles.h2}>Web routes</h2>
    <div className={learnStyles.tableWrap}>
      <table className={learnStyles.table}>
        <thead>
          <tr>
            <th className={learnStyles.th}>Path</th>
            <th className={learnStyles.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          {LEARN_ROUTE_ROWS.map((row) => (
            <tr key={row.path}>
              <td className={learnStyles.td}>
                <code className={learnStyles.code}>{row.path}</code>
              </td>
              <td className={learnStyles.td}>{row.purpose}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
