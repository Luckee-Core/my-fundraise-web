'use client';

import { useRouter } from 'next/navigation';
import { INVESTOR_DISCOVERY_RUN_DETAIL_PAGE_PATH } from '@/config/routes';
import type { InvestorDiscoveryRun } from '@/model/investor-discovery';
import { useAppDispatch } from '@/store';
import { openInvestorDiscoveryRunThunk } from '@/store/thunks/investor-discovery';
import { formatDateMedium } from '@/utils/date-time';
import { describeRunInputs, formatUsd, getRunStatusBadgeClass, getRunStatusLabel } from '../../utils';

type InvestorDiscoveryRunRowProps = {
  run: InvestorDiscoveryRun;
};

export const InvestorDiscoveryRunRow = ({ run }: InvestorDiscoveryRunRowProps) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const open = async () => {
    const status = await dispatch(openInvestorDiscoveryRunThunk(run.id));
    if (status === 200) router.push(INVESTOR_DISCOVERY_RUN_DETAIL_PAGE_PATH);
  };

  return (
    <tr
      className={styles.row}
      tabIndex={0}
      onClick={() => {
        void open();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') void open();
      }}
    >
      <td className={styles.tdStrong}>{describeRunInputs(run.inputs)}</td>
      <td className={styles.td}>
        <span className={getRunStatusBadgeClass(run.status)}>{getRunStatusLabel(run.status)}</span>
      </td>
      <td className={styles.tdRight}>{run.candidateCount}</td>
      <td className={styles.tdRight}>{run.siteCount}</td>
      <td className={styles.tdRight}>{formatUsd(run.costUsd)}</td>
      <td className={styles.tdRightMuted}>{formatDateMedium(run.createdAt)}</td>
    </tr>
  );
};

const styles = {
  row: `
    cursor-pointer border-b border-gray-100 transition-colors hover:bg-blue-50/60
    focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500
  `,
  td: `
    px-4 py-3 text-gray-700
  `,
  tdStrong: `
    px-4 py-3 font-medium text-gray-900
  `,
  tdRight: `
    px-4 py-3 text-right text-gray-800
  `,
  tdRightMuted: `
    px-4 py-3 text-right text-gray-500
  `,
};
