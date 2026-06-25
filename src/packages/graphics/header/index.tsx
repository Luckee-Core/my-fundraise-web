'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { GraphicsBuilderActions } from '@/store/builders/graphicsBuilder';
import { fetchGraphicsThunk } from '@/store/thunks/graphics';
import { GRAPHICS_STUDIO_PATH } from '@/config/routes';
import { getGraphicGenerationStatus } from '@/api/graphics';

const POLL_MS = 15000;

/**
 * New graphic button — opens create modal.
 */
export const GraphicsListNewGraphicButton = () => {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      className={styles.addBtn}
      onClick={() => dispatch(GraphicsBuilderActions.openCreateGraphicModal())}
    >
      <Plus className={styles.addIcon} aria-hidden />
      New graphic
    </button>
  );
};

/**
 * List page header with load/poll while generation is in progress.
 */
export const GraphicsListHeader = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const listLoadStatus = useAppSelector((s) => s.graphicsBuilder.listLoadStatus);
  const listError = useAppSelector((s) => s.graphicsBuilder.listError);
  const graphicsById = useAppSelector((s) => s.graphics);

  const hasPendingGeneration = Object.values(graphicsById).some((graphic) => {
    const status = getGraphicGenerationStatus(graphic.metadata);
    return status === 'queued' || status === 'running';
  });

  useEffect(() => {
    void dispatch(fetchGraphicsThunk());
  }, [dispatch]);

  useEffect(() => {
    router.prefetch(GRAPHICS_STUDIO_PATH);
  }, [router]);

  useEffect(() => {
    if (!hasPendingGeneration) {
      return;
    }
    const timer = window.setInterval(() => {
      void dispatch(fetchGraphicsThunk());
    }, POLL_MS);
    return () => window.clearInterval(timer);
  }, [dispatch, hasPendingGeneration]);

  return (
    <>
      <div className={styles.subtextBar}>
        <p className={styles.subtext}>
          Marketing graphics with AI-generated TSX via Cursor. Preview and export PNG in the studio.
        </p>
        <GraphicsListNewGraphicButton />
      </div>

      {listLoadStatus === 'loading' ? <p className={styles.muted}>Loading…</p> : null}
      {listError ? <p className={styles.errorText}>{listError}</p> : null}
      {hasPendingGeneration ? (
        <p className={styles.muted}>Generation in progress — list refreshes automatically.</p>
      ) : null}
    </>
  );
};

const styles = {
  subtextBar: `
    flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-2
  `,
  subtext: `min-w-0 flex-1 text-xs text-gray-600`,
  addBtn: `
    inline-flex shrink-0 items-center gap-1 rounded-md border border-orange-500 bg-orange-500 px-2 py-1 text-xs font-medium
    text-white hover:bg-orange-600
  `,
  addIcon: `h-3.5 w-3.5`,
  muted: `px-4 text-xs text-gray-500`,
  errorText: `px-4 text-xs text-red-600`,
};
