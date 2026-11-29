import Link from 'next/link';
import { API_DOCS_PATH } from '@/config/routes';
import { LEARN_HTTP_ROWS, LEARN_RESPONSE_ENVELOPE } from '../../content/learn-content';
import { learnStyles } from '../../learn-styles';

/**
 * HTTP contract — Express mounts and response envelope; links to the live catalog.
 */
export const LearnHttpContractSection = () => (
  <section id="http-contract" className={learnStyles.section}>
    <h2 className={learnStyles.h2}>HTTP contract</h2>
    <p className={learnStyles.lead}>
      Every Express response uses <code className={learnStyles.code}>{LEARN_RESPONSE_ENVELOPE}</code>.
    </p>
    <div className={learnStyles.tableWrap}>
      <table className={learnStyles.table}>
        <thead>
          <tr>
            <th className={learnStyles.th}>Mount</th>
            <th className={learnStyles.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          {LEARN_HTTP_ROWS.map((row) => (
            <tr key={row.mount}>
              <td className={learnStyles.td}>
                <code className={learnStyles.code}>{row.mount}</code>
              </td>
              <td className={learnStyles.td}>{row.purpose}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className={learnStyles.p}>
      Full method-by-method reference:{' '}
      <Link href={API_DOCS_PATH} className={learnStyles.link}>
        API reference
      </Link>{' '}
      (fetched live from your Express server).
    </p>
  </section>
);
