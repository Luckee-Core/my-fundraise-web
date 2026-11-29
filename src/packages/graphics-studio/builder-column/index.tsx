"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { CurrentStudioEditorActions } from "@/store/current/currentStudioEditor";
import { TsxPreviewPane } from '@/components/tsx-editor';
import { GraphicsStudioBuilderColumnActions } from './actions';

export const GraphicsStudioBuilderColumn = () => {
  const dispatch = useAppDispatch();
  const currentStudioEditor = useAppSelector((s) => s.currentStudioEditor);
  const currentGraphic = useAppSelector((s) => s.currentGraphic);
  const { tsxDraft, tsxBaselineForPreview } = currentStudioEditor;
  const { id: graphicId, canvasWidthPx, canvasHeightPx } = currentGraphic;

  useEffect(() => {
    dispatch(CurrentStudioEditorActions.alignTsxBaselineToCurrentDraft());
  }, [dispatch, graphicId]);

  const previewHasContent = Boolean(tsxDraft.trim());

  return (
    <TsxPreviewPane
      tsxDraft={tsxDraft}
      tsxBaselineForPreview={tsxBaselineForPreview}
      canvasWidthPx={canvasWidthPx}
      canvasHeightPx={canvasHeightPx}
      previewKey={graphicId}
      headerActions={<GraphicsStudioBuilderColumnActions previewHasContent={previewHasContent} />}
      onMeasuredHeightChange={(heightPx) =>
        dispatch(CurrentStudioEditorActions.setPreviewMeasuredContentHeightPx(heightPx))
      }
    />
  );
};
