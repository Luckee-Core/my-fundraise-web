'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  clampStudioPreviewDimension,
  compileImageStudioTsx,
  computePreviewDisplayScale,
  computeStudioIframeSrcDoc,
  IMAGE_STUDIO_PREVIEW_HEIGHT_POST_MESSAGE_TYPE,
  IMAGE_STUDIO_PREVIEW_IFRAME_ELEMENT_ID,
  isStudioPreviewMeasuredHeightCredible,
  measureStudioPreviewIframeContentHeightPx,
  resolveStudioPreviewHeightPx,
} from '@/packages/graphics-studio/utils';

const TSX_PREVIEW_DEBOUNCE_MS = 400;

type Props = {
  tsxDraft: string;
  tsxBaselineForPreview: string;
  canvasWidthPx: number;
  canvasHeightPx: number;
  previewKey: string;
  headerActions?: ReactNode;
  onMeasuredHeightChange?: (heightPx: number | null) => void;
};

function useElementWidth<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        if (Number.isFinite(w)) setWidth(w);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, width];
}

export const TsxPreviewPane = (props: Props) => {
  const {
    tsxDraft,
    tsxBaselineForPreview,
    canvasWidthPx,
    canvasHeightPx,
    previewKey,
    headerActions,
    onMeasuredHeightChange,
  } = props;

  const previewW = clampStudioPreviewDimension(canvasWidthPx, 960);
  const storedCanvasH = clampStudioPreviewDimension(canvasHeightPx, 540);
  const [previewMeasuredContentHeightPx, setPreviewMeasuredContentHeightPx] = useState<number | null>(null);

  const displayPreviewH = resolveStudioPreviewHeightPx(storedCanvasH, previewMeasuredContentHeightPx);

  const measuredContentHeightPx =
    previewMeasuredContentHeightPx != null &&
    isStudioPreviewMeasuredHeightCredible(previewMeasuredContentHeightPx, storedCanvasH)
      ? previewMeasuredContentHeightPx
      : null;

  const [previewAreaRef, previewAreaWidth] = useElementWidth<HTMLDivElement>();

  const previewDisplayScale = useMemo(
    () => computePreviewDisplayScale(previewW, previewAreaWidth),
    [previewW, previewAreaWidth]
  );

  const previewDisplayW = previewW * previewDisplayScale;
  const previewDisplayH = displayPreviewH * previewDisplayScale;

  const tsxPreviewOutOfSync = Boolean(tsxDraft.trim()) && tsxDraft !== tsxBaselineForPreview;

  const [debouncedTsxDraft, setDebouncedTsxDraft] = useState(tsxDraft);

  useEffect(() => {
    if (!tsxDraft.trim()) {
      setDebouncedTsxDraft('');
      return;
    }
    const id = window.setTimeout(() => setDebouncedTsxDraft(tsxDraft), TSX_PREVIEW_DEBOUNCE_MS);
    return () => window.clearTimeout(id);
  }, [tsxDraft]);

  useEffect(() => {
    setPreviewMeasuredContentHeightPx(null);
    onMeasuredHeightChange?.(null);
  }, [previewKey, onMeasuredHeightChange]);

  const applyMeasuredHeight = useCallback(
    (raw: number | null) => {
      if (raw == null || !Number.isFinite(raw) || raw <= 0) return;
      const clamped = clampStudioPreviewDimension(raw, storedCanvasH);
      if (!isStudioPreviewMeasuredHeightCredible(clamped, storedCanvasH)) return;
      setPreviewMeasuredContentHeightPx(clamped);
      onMeasuredHeightChange?.(clamped);
    },
    [onMeasuredHeightChange, storedCanvasH]
  );

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; heightPx?: unknown } | null;
      if (data?.type !== IMAGE_STUDIO_PREVIEW_HEIGHT_POST_MESSAGE_TYPE) return;
      if (typeof data.heightPx !== 'number') return;
      applyMeasuredHeight(data.heightPx);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [applyMeasuredHeight]);

  const iframeSrcDoc = useMemo(
    () =>
      computeStudioIframeSrcDoc({
        tsxDraft: debouncedTsxDraft,
        previewW,
        previewH: storedCanvasH,
      }),
    [debouncedTsxDraft, previewW, storedCanvasH]
  );

  useEffect(() => {
    if (!iframeSrcDoc.trim()) return;
    const poll = () => {
      const iframe = document.getElementById(
        IMAGE_STUDIO_PREVIEW_IFRAME_ELEMENT_ID
      ) as HTMLIFrameElement | null;
      if (!iframe) return;
      applyMeasuredHeight(measureStudioPreviewIframeContentHeightPx(iframe));
    };
    const t0 = window.setTimeout(poll, 100);
    const t1 = window.setTimeout(poll, 500);
    const t2 = window.setTimeout(poll, 1200);
    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [applyMeasuredHeight, iframeSrcDoc]);

  const tsxCompileError = useMemo(() => {
    const trimmed = debouncedTsxDraft.trim();
    if (!trimmed) return null;
    const result = compileImageStudioTsx(debouncedTsxDraft);
    if ('error' in result) return result.error;
    return null;
  }, [debouncedTsxDraft]);

  const previewHasContent = Boolean(iframeSrcDoc.trim());

  return (
    <div className={styles.root}>
      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.headerRow}>
            <div className={styles.titleBlock}>
              <h2 className={styles.h2}>Preview</h2>
              <p className={styles.canvasMeta}>
                Canvas {previewW}×{storedCanvasH}px
                {measuredContentHeightPx != null && measuredContentHeightPx !== storedCanvasH
                  ? ` · content ≈ ${measuredContentHeightPx}px`
                  : null}
              </p>
            </div>
            {headerActions}
          </div>
          {tsxPreviewOutOfSync ? (
            <p className={styles.staleBanner} role="status">
              TSX changed since last save—live preview follows the editor. Save to persist.
            </p>
          ) : null}
          {tsxCompileError ? (
            <div className={styles.compileError} role="alert">
              <p className={styles.compileErrorTitle}>TSX compile error</p>
              <pre className={styles.compileErrorPre}>{tsxCompileError}</pre>
            </div>
          ) : null}
        </div>

        <div ref={previewAreaRef} className={styles.previewArea}>
          {previewHasContent ? (
            <div className={styles.frameViewport}>
              <div
                className={styles.previewScaleWrap}
                style={{ width: previewDisplayW, height: previewDisplayH }}
              >
                <iframe
                  id={IMAGE_STUDIO_PREVIEW_IFRAME_ELEMENT_ID}
                  title="Layout preview"
                  className={styles.previewFrame}
                  width={previewW}
                  height={displayPreviewH}
                  sandbox="allow-scripts allow-same-origin allow-modals allow-popups allow-popups-to-escape-sandbox"
                  srcDoc={iframeSrcDoc}
                  style={{
                    width: previewW,
                    height: displayPreviewH,
                    transform: `scale(${previewDisplayScale})`,
                    transformOrigin: 'top left',
                  }}
                />
              </div>
            </div>
          ) : (
            <div className={styles.frameViewport}>
              <div
                className={styles.placeholder}
                style={{ width: previewDisplayW, height: previewDisplayH }}
              >
                <p className={styles.placeholderText}>
                  {tsxDraft.trim()
                    ? 'TSX preview will appear after a short debounce once TSX compiles.'
                    : 'Add TSX in the editor to render a preview.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const styles = {
  root: `flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto p-0`,
  panel: `flex flex-col gap-3 rounded-sm border border-gray-200 bg-white p-4 shadow-sm`,
  panelHeader: `flex flex-col gap-3`,
  previewArea: `w-full max-w-full`,
  h2: `text-sm font-semibold text-gray-900`,
  titleBlock: `flex min-w-0 flex-col gap-0.5`,
  canvasMeta: `text-[11px] font-medium text-gray-500`,
  staleBanner: `
    mt-2 rounded-md border border-orange-300 bg-orange-50 px-3 py-2 text-xs font-medium text-orange-900
  `,
  compileError: `mt-2 rounded-md border border-red-200 bg-red-50 px-3 py-2`,
  compileErrorTitle: `text-xs font-semibold text-red-900`,
  compileErrorPre: `mt-1 max-h-32 overflow-auto text-xs font-mono text-red-950 whitespace-pre-wrap break-words`,
  headerRow: `flex flex-wrap items-center justify-between gap-2`,
  frameViewport: `inline-block max-w-full shrink-0 rounded-md border border-gray-200 bg-gray-100`,
  previewScaleWrap: `relative shrink-0 overflow-hidden rounded-[inherit]`,
  placeholder: `
    flex max-w-none shrink-0 items-center justify-center rounded-md border border-dashed
    border-gray-300 bg-gray-50 px-2 py-3 text-center
  `,
  placeholderText: `text-sm text-gray-500`,
  previewFrame: `absolute left-0 top-0 block border-0 bg-white`,
} as const;
