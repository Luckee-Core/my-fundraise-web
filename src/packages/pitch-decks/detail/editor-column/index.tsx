'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { CurrentPitchDeckSlideEditorActions } from '@/store/current/currentPitchDeckSlideEditor';
import { savePitchDeckSlideTsxThunk } from '@/store/thunks/pitch-deck-slides';
import { TsxEditorPane } from '@/components/tsx-editor';

export const PitchDeckSlideEditorColumn = () => {
  const dispatch = useAppDispatch();
  const slideEditor = useAppSelector((s) => s.currentPitchDeckSlideEditor);

  return (
    <div className={styles.pane}>
      <TsxEditorPane
        tsxDraft={slideEditor.tsxDraft}
        isSaving={slideEditor.isSaving}
        onChange={(value) => dispatch(CurrentPitchDeckSlideEditorActions.setTsxDraft(value))}
        onSave={async () => {
          await dispatch(savePitchDeckSlideTsxThunk());
        }}
        title="Slide TSX"
      />
    </div>
  );
};

const styles = {
  pane: `
    flex min-w-0 flex-col overflow-hidden rounded-sm border border-gray-200 bg-white
    max-lg:w-full max-lg:flex-none lg:min-h-0 lg:w-1/3 lg:max-w-[33%]
  `,
} as const;
