"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { CurrentStudioEditorActions } from "@/store/current/currentStudioEditor";
import { TsxPreviewPane } from '@/components/tsx-editor';
import { GraphicsStudioBuilderColumnActions } from './actions';

export const GraphicsStudioBuilderColumn = () => {
  const dispatch = useAppDispatch();
  const tsxDraft = useAppSelector((s) => s.currentStudioEditor.tsxDraft);
  const tsxBaselineForPreview = useAppSelector((s) => s.currentStudioEditor.tsxBaselineForPreview);
  const graphicId = useAppSelector((s) => s.currentGraphic.id);
  const canvasWidthPx = useAppSelector((s) => s.currentGraphic.canvasWidthPx);
  const canvasHeightPx = useAppSelector((s) => s.currentGraphic.canvasHeightPx);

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
