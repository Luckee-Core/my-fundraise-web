import html2canvas from 'html2canvas';
import type { AppThunk } from '@/store/types';
import { CurrentStudioEditorActions } from '@/store/current/currentStudioEditor';
import {
  IMAGE_STUDIO_PREVIEW_IFRAME_ELEMENT_ID,
  IMAGE_STUDIO_PREVIEW_ROOT_ELEMENT_ID,
  normalizeStudioPreviewCloneForPngCapture,
} from '@/packages/graphics-studio/utils';

/**
 * Captures the studio preview iframe as PNG.
 */
export const downloadGraphicPreviewPngThunk =
  (): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch, getState) => {
    const state = getState();
    const graphicId = state.currentGraphic.id;
    if (!graphicId) {
      return 400;
    }

    if (typeof document === 'undefined') {
      return 500;
    }

    const iframe = document.getElementById(
      IMAGE_STUDIO_PREVIEW_IFRAME_ELEMENT_ID,
    ) as HTMLIFrameElement | null;
    const doc = iframe?.contentDocument;
    const body = doc?.body;
    if (!doc || !body) {
      return 400;
    }

    const root = doc.getElementById(IMAGE_STUDIO_PREVIEW_ROOT_ELEMENT_ID);
    const target = (root ?? body) as HTMLElement;
    const graphic = state.currentGraphic;
    const downloadBasename = graphic.title || graphic.id || 'layout';

    dispatch(CurrentStudioEditorActions.setIsDownloadingPreviewPng(true));
    try {
      const canvas = await html2canvas(target, {
        backgroundColor: '#ffffff',
        foreignObjectRendering: true,
        scale: 2,
        scrollX: 0,
        scrollY: 0,
        useCORS: true,
        logging: false,
        onclone: (clonedDoc) => {
          normalizeStudioPreviewCloneForPngCapture(clonedDoc);
          const clonedBody = clonedDoc.body;
          clonedBody.classList.remove('antialiased');
          clonedBody.style.setProperty('-webkit-font-smoothing', 'auto');
          clonedBody.style.setProperty('moz-osx-font-smoothing', 'auto');
        },
      });
      const safe = downloadBasename.replace(/[^a-zA-Z0-9-_]+/g, '-').slice(0, 60) || 'layout';
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `${safe}-preview.png`;
      a.click();
      return 200;
    } catch {
      return 500;
    } finally {
      dispatch(CurrentStudioEditorActions.setIsDownloadingPreviewPng(false));
    }
  };
