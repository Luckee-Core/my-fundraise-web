'use client';

import { startTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/store';
import type { PitchDeck, PitchDeckType } from '@/model/pitch-deck';
import { PITCH_DECK_DETAIL_PAGE_PATH } from '@/config/routes';
import { openPitchDeckDetailThunk } from '@/store/thunks/pitch-decks';
import { formatDateMedium } from '@/utils/date-time/formatDateMedium';

type PitchDecksTableRowProps = {
  deck: PitchDeck;
};

const deckTypeLabel = (deckType: PitchDeckType): string =>
  deckType === 'intro_screener' ? 'Intro screener' : 'Investor deep dive';

export const PitchDecksTableRow = ({ deck }: PitchDecksTableRowProps) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleOpen = () => {
    void (async () => {
      const status = await dispatch(openPitchDeckDetailThunk(deck.id));
      if (status !== 200) return;
      startTransition(() => {
        router.push(PITCH_DECK_DETAIL_PAGE_PATH);
      });
    })();
  };

  return (
    <tr className={styles.bodyRow} onClick={() => handleOpen()}>
      <td className={styles.td}>
        <span className={styles.name}>{deck.name}</span>
      </td>
      <td className={styles.tdMuted}>{deckTypeLabel(deck.deckType)}</td>
      <td className={styles.tdMuted}>v{deck.versionNumber}</td>
      <td className={styles.tdMuted}>
        <span className={styles.status}>{deck.status}</span>
      </td>
      <td className={styles.tdMutedRight}>{formatDateMedium(deck.updatedAt)}</td>
    </tr>
  );
};

const styles = {
  bodyRow: `
    cursor-pointer border-b border-gray-200 transition-colors last:border-b-0 hover:bg-gray-50
  `,
  td: `
    px-3 py-3 text-sm text-gray-900
  `,
  tdMuted: `
    px-3 py-3 text-sm text-gray-500 whitespace-nowrap
  `,
  tdMutedRight: `
    px-3 py-3 text-right text-sm text-gray-500 whitespace-nowrap
  `,
  name: `
    font-semibold text-gray-900
  `,
  status: `
    inline-flex rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium capitalize text-gray-700
  `,
};
