'use client';

import { useAppSelector } from '@/store';
import {
  PITCH_DECK_SLIDE_CANVAS_HEIGHT_PX,
  PITCH_DECK_SLIDE_CANVAS_WIDTH_PX,
} from '@/model/pitch-deck';
import { TsxPreviewPane } from '@/components/tsx-editor';

export const PitchDeckSlidePreviewColumn = () => {
  const slideEditor = useAppSelector((s) => s.currentPitchDeckSlideEditor);

  return (
    <div className={styles.pane}>
      <TsxPreviewPane
        tsxDraft={slideEditor.tsxDraft}
        tsxBaselineForPreview={slideEditor.tsxBaselineForPreview}
        canvasWidthPx={PITCH_DECK_SLIDE_CANVAS_WIDTH_PX}
        canvasHeightPx={PITCH_DECK_SLIDE_CANVAS_HEIGHT_PX}
        previewKey={slideEditor.activeSlideId}
      />
    </div>
  );
};

const styles = {
  pane: `
    flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto
    max-lg:w-full max-lg:flex-none lg:min-h-0
  `,
} as const;
