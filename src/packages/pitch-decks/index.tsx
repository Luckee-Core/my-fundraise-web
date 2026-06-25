'use client';

import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { PitchDeckStudioBuilderColumn } from './builder-column';
import { PitchDeckSlideStudioChatColumn } from './chat-column';
import {
  getAllPitchDecksThunk,
  selectPitchDeckThunk,
  syncCurrentPitchDeckSlidesThunk,
} from '@/store/thunks';
import { PitchDeckBuilderActions } from '@/store/builders';
import {
  PitchDeckSlideCoachTranscriptDataPointJunctionsActions,
  PitchDeckSlideStudioActions,
} from '@/store/dumps';
import { PITCH_DECKS_PATH } from '@/config/routes';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';

export const PitchDecksPage = () => {
  const dispatch = useAppDispatch();
  const pitchDecks = useAppSelector((state) => state.pitchDecks);
  const currentPitchDeck = useAppSelector((state) => state.currentPitchDeck);
  const hasInitializedAutosaveRef = useRef<boolean>(false);
  const lastSavedDeckSignatureRef = useRef<string>('');
  const deckList = Object.values(pitchDecks).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );

  useRegisterBreadcrumbTrail(
    () => [{ label: 'Pitch Decks', href: PITCH_DECKS_PATH }],
    [],
  );

  useEffect(() => {
    if (deckList.length > 0) return;
    void dispatch(getAllPitchDecksThunk());
  }, [deckList.length, dispatch]);

  useEffect(() => {
    if (currentPitchDeck) return;
    if (deckList.length > 0) {
      void dispatch(selectPitchDeckThunk(deckList[0].id));
    }
  }, [currentPitchDeck, deckList, dispatch]);

  useEffect(() => {
    if (!currentPitchDeck?.id) return;
    dispatch(PitchDeckBuilderActions.setActiveStudioSlideKey('cover'));
    dispatch(PitchDeckSlideStudioActions.reset());
    dispatch(PitchDeckSlideCoachTranscriptDataPointJunctionsActions.clearAll());
  }, [currentPitchDeck?.id, dispatch]);

  useEffect(() => {
    if (!currentPitchDeck) return;
    const signature = JSON.stringify({
      id: currentPitchDeck.id,
      slides: currentPitchDeck.slides,
    });

    if (!hasInitializedAutosaveRef.current) {
      hasInitializedAutosaveRef.current = true;
      lastSavedDeckSignatureRef.current = signature;
      return;
    }

    if (lastSavedDeckSignatureRef.current === signature) return;

    const timeout = setTimeout(async () => {
      const status = await dispatch(syncCurrentPitchDeckSlidesThunk());
      if (status === 200) {
        lastSavedDeckSignatureRef.current = signature;
      }
    }, 700);

    return () => clearTimeout(timeout);
  }, [currentPitchDeck, dispatch]);

  return (
    <div className={styles.page}>
      <div className={styles.studioWrap}>
        <div className={styles.studioShell}>
          <div className={styles.chatPane}>
            <PitchDeckSlideStudioChatColumn />
          </div>
          <div className={styles.studioDivider} aria-hidden />
          <div className={styles.builderPane}>
            <PitchDeckStudioBuilderColumn />
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: `
    flex h-full min-h-0 flex-col gap-4
  `,
  studioWrap: `
    flex min-h-[480px] min-w-0 flex-1 flex-col
    lg:min-h-[560px]
  `,
  studioShell: `
    flex w-full min-w-0 flex-1 flex-col gap-4
    lg:min-h-0 lg:flex-row lg:gap-5 lg:overflow-hidden
  `,
  chatPane: `
    flex min-h-[320px] min-w-0 flex-col overflow-hidden rounded-lg bg-zinc-50
    lg:min-h-0 lg:max-h-[calc(100vh-12rem)] lg:w-1/3 lg:max-w-none lg:shrink-0 lg:flex-none
  `,
  studioDivider: `
    hidden lg:block w-px shrink-0 self-stretch bg-gray-300
  `,
  builderPane: `
    flex min-h-[360px] min-w-0 flex-1 flex-col overflow-hidden rounded-lg bg-zinc-50
    lg:min-h-0 lg:max-h-[calc(100vh-12rem)] lg:min-w-0 lg:flex-1
  `,
};
