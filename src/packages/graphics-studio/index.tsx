'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentStudioEditorActions } from '@/store/current/currentStudioEditor';
import { GRAPHICS_PATH, GRAPHICS_STUDIO_PATH } from '@/config/routes';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import { parseStudioDraftFromMetadata } from '@/packages/graphics-studio/utils';
import { GraphicsStudioBuilderColumn } from './builder-column';
import { GraphicsStudioEditorColumn } from './editor-column';
import { GraphicsStudioHeader } from './header';

/**
 * Studio for currentGraphic: TSX preview, save, PNG export.
 */
export const GraphicsStudioPage = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const graphic = useAppSelector((s) => s.currentGraphic);

  useRegisterBreadcrumbTrail(
    () => [
      { label: 'Graphics', href: GRAPHICS_PATH },
      { label: graphic.title?.trim() || 'Studio' },
    ],
    [graphic.title],
  );

  useEffect(() => {
    if (!graphic.id) {
      dispatch(CurrentStudioEditorActions.resetStudioEditorState());
      void router.replace(GRAPHICS_PATH);
      return;
    }
    const draft = parseStudioDraftFromMetadata(graphic.metadata);
    dispatch(
      CurrentStudioEditorActions.hydrateStudioForGraphic({
        graphicId: graphic.id,
        tsx: draft?.tsx ?? '',
      }),
    );
  }, [graphic.id, graphic.metadata, dispatch, router]);

  if (!graphic.id) {
    return null;
  }

  return (
    <div className={styles.root}>
      <GraphicsStudioHeader />
      <div className={styles.shell}>
        <div className={styles.editorPane}>
          <GraphicsStudioEditorColumn />
        </div>
        <div className={styles.divider} aria-hidden />
        <div className={styles.builderPane}>
          <GraphicsStudioBuilderColumn />
        </div>
      </div>
    </div>
  );
};

const styles = {
  root: `flex w-full min-w-0 flex-col gap-2 max-lg:flex-none max-lg:min-h-0 lg:min-h-0 lg:flex-1`,
  shell: `
    flex w-full min-w-0 flex-col gap-4 bg-zinc-50 pt-2 max-lg:flex-none
    lg:flex-1 lg:min-h-0 lg:flex-row lg:items-stretch lg:gap-0 lg:overflow-hidden
  `,
  divider: `hidden lg:block w-px shrink-0 bg-gray-300 self-stretch mx-2`,
  editorPane: `
    flex min-w-0 flex-col overflow-hidden rounded-sm border border-gray-200 bg-white
    max-lg:w-full max-lg:flex-none max-lg:shrink-0 lg:min-h-0 lg:w-1/2 lg:max-w-[50%]
  `,
  builderPane: `
    flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto
    max-lg:w-full max-lg:flex-none max-lg:shrink-0 lg:min-h-0
  `,
};
