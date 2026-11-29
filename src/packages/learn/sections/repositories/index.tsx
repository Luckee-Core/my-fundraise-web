import { LEARN_REPO_ROWS } from '../../content/learn-content';
import { learnStyles } from '../../learn-styles';

/**
 * Repositories — the three services and what each owns.
 */
export const LearnRepositoriesSection = () => (
  <section id="repositories" className={learnStyles.section}>
    <h2 className={learnStyles.h2}>Repositories</h2>
    <p className={learnStyles.lead}>
      Three repos, three processes. Each one owns a single layer.
    </p>
    <div className={learnStyles.tableWrap}>
      <table className={learnStyles.table}>
        <thead>
          <tr>
            <th className={learnStyles.th}>Repository</th>
            <th className={learnStyles.th}>Runs on</th>
            <th className={learnStyles.th}>Owns</th>
            <th className={learnStyles.th}>Does not own</th>
          </tr>
        </thead>
        <tbody>
          {LEARN_REPO_ROWS.map((row) => (
            <tr key={row.name}>
              <td className={learnStyles.td}>
                {row.href ? (
                  <a href={row.href} className={learnStyles.link} target="_blank" rel="noopener noreferrer">
                    {row.name}
                  </a>
                ) : (
                  <code className={learnStyles.code}>{row.name}</code>
                )}
              </td>
              <td className={learnStyles.td}>{row.runsOn}</td>
              <td className={learnStyles.td}>{row.owns}</td>
              <td className={learnStyles.td}>{row.doesNotOwn}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
