'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/store';
import { getAllPitchDecksThunk } from '@/store/thunks';
import { PITCH_DECKS_PATH, PITCH_DECK_DETAIL_PAGE_PATH } from '@/config/routes';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import { CreatePitchDeckModal } from '../create-pitch-deck-modal';
import { PitchDecksListHeader } from './header';
import { PitchDecksTable } from './table';

export const PitchDecksListPage = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  useRegisterBreadcrumbTrail(() => [{ label: 'Pitch Decks', href: PITCH_DECKS_PATH }], []);

  useEffect(() => {
    void dispatch(getAllPitchDecksThunk());
  }, [dispatch]);

  useEffect(() => {
    router.prefetch(PITCH_DECK_DETAIL_PAGE_PATH);
  }, [router]);

  return (
    <div className={styles.page}>
      <PitchDecksListHeader />
      <div className={styles.body}>
        <PitchDecksTable />
      </div>
      <CreatePitchDeckModal />
    </div>
  );
};

const styles = {
  page: `
    flex h-full min-h-0 flex-col
  `,
  body: `
    flex min-h-0 flex-1 flex-col px-4 pb-8
  `,
};
