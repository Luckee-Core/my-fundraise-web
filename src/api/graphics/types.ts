export type GraphicGenerationStatus = 'queued' | 'running' | 'complete' | 'failed';

export type Graphic = {
  id: string;
  title: string;
  canvasWidthPx: number;
  canvasHeightPx: number;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

export type CreateGraphicInput = {
  title: string;
  canvasWidthPx: number;
  canvasHeightPx: number;
  creativeBrief?: string;
};

export type PatchGraphicStudioDraftInput = {
  tsx: string;
};

export type UpdateGraphicDetailsInput = {
  title: string;
  canvasWidthPx: number;
  canvasHeightPx: number;
};

export const getGraphicGenerationStatus = (
  metadata: Record<string, unknown>,
): GraphicGenerationStatus | null => {
  const value = metadata.generationStatus;
  if (
    value === 'queued' ||
    value === 'running' ||
    value === 'complete' ||
    value === 'failed'
  ) {
    return value;
  }
  return null;
};
