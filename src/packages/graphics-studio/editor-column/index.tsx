"use client";

import { useAppDispatch, useAppSelector } from "@/store";
import { CurrentStudioEditorActions } from "@/store/current/currentStudioEditor";
import { saveGraphicStudioDraftThunk } from '@/store/thunks/graphics';
import { TsxEditorPane } from '@/components/tsx-editor';

export const GraphicsStudioEditorColumn = () => {
  const dispatch = useAppDispatch();
  const currentStudioEditor = useAppSelector((s) => s.currentStudioEditor);
  const { tsxDraft, isSavingDraft } = currentStudioEditor;

  return (
    <TsxEditorPane
      tsxDraft={tsxDraft}
      isSaving={isSavingDraft}
      onChange={(value) => dispatch(CurrentStudioEditorActions.setTsxDraft(value))}
      onSave={async () => {
        await dispatch(saveGraphicStudioDraftThunk());
      }}
    />
  );
};
