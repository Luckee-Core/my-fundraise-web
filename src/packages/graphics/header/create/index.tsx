'use client';

import { useEffect, useMemo, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { GraphicsBuilderActions } from '@/store/builders/graphicsBuilder';
import { createAndGenerateGraphicThunk } from '@/store/thunks/graphics';
import { SOCIAL_CANVAS_PRESETS, type SocialCanvasPreset } from '@/utils/image-creation-studio';

const MAX_CREATIVE_BRIEF_CHARS = 4000;

/**
 * Create modal: title, canvas presets, creative brief; queues Cursor TSX generation.
 */
export const GraphicsListCreateModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((s) => s.graphicsBuilder.isCreateGraphicModalOpen);
  const isGenerating = useAppSelector((s) => s.graphicsBuilder.isGenerating);
  const newTitle = useAppSelector((s) => s.graphicsBuilder.createGraphicTitleDraft);
  const creativeBrief = useAppSelector((s) => s.graphicsBuilder.createGraphicCreativeBriefDraft);
  const canvasWidthPx = useAppSelector((s) => s.graphicsBuilder.createGraphicCanvasWidthPx);
  const canvasHeightPx = useAppSelector((s) => s.graphicsBuilder.createGraphicCanvasHeightPx);
  const selectedPresetId = useAppSelector((s) => s.graphicsBuilder.createGraphicSelectedPresetId);
  const [formError, setFormError] = useState<string | null>(null);

  const presetsByPlatform = useMemo(() => {
    const map = new Map<string, SocialCanvasPreset[]>();
    for (const preset of SOCIAL_CANVAS_PRESETS) {
      const list = map.get(preset.platform) ?? [];
      list.push(preset);
      map.set(preset.platform, list);
    }
    return Array.from(map.entries());
  }, []);

  useEffect(() => {
    if (!isOpen) return;
  }, [isOpen]);

  const handlePickPreset = (preset: SocialCanvasPreset) => {
    dispatch(
      GraphicsBuilderActions.applyCreateGraphicPreset({
        id: preset.id,
        widthPx: preset.widthPx,
        heightPx: preset.heightPx,
      }),
    );
  };

  const handleDimensionInput = (which: 'w' | 'h', raw: string) => {
    const n = parseInt(raw, 10);
    if (which === 'w') {
      dispatch(GraphicsBuilderActions.setCreateGraphicCanvasWidthPx(Number.isFinite(n) ? n : 0));
      return;
    }
    dispatch(GraphicsBuilderActions.setCreateGraphicCanvasHeightPx(Number.isFinite(n) ? n : 0));
  };

  const handleSubmitCreate = async () => {
    const title = newTitle.trim() || 'Untitled graphic';
    const brief = creativeBrief.trim();
    const w = Math.round(canvasWidthPx);
    const h = Math.round(canvasHeightPx);

    if (!brief) {
      setFormError('Creative brief is required');
      return;
    }
    if (!Number.isFinite(w) || !Number.isFinite(h) || w < 64 || h < 64) {
      setFormError('Width and height must be numbers of at least 64px');
      return;
    }

    setFormError(null);

    const status = await dispatch(
      createAndGenerateGraphicThunk({
        title,
        canvasWidthPx: w,
        canvasHeightPx: h,
        creativeBrief: brief,
      }),
    );

    if (status === 400) {
      setFormError('Check title, size, and creative brief');
      return;
    }
    if (status !== 200) {
      setFormError('Could not start graphic generation');
      return;
    }

    dispatch(GraphicsBuilderActions.closeCreateGraphicModal());
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={styles.modalBackdrop}
      role="presentation"
      onClick={() => dispatch(GraphicsBuilderActions.closeCreateGraphicModal())}
    >
      <div
        className={styles.modalCard}
        role="dialog"
        aria-modal="true"
        aria-labelledby="graphic-create-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="graphic-create-title" className={styles.modalTitle}>
          New graphic
        </h2>

        <label className={styles.modalLabel}>
          <span className={styles.modalLabelText}>Title</span>
          <input
            type="text"
            className={styles.modalInput}
            value={newTitle}
            onChange={(e) => dispatch(GraphicsBuilderActions.setCreateGraphicTitleDraft(e.target.value))}
            placeholder="e.g. Monday digest promo"
            autoFocus
          />
        </label>

        <div className={styles.dimSection}>
          <p className={styles.sectionTitle}>Canvas size (px)</p>
          <div className={styles.dimRow}>
            <label className={styles.dimField}>
              <span className={styles.modalLabelText}>Width</span>
              <input
                type="number"
                className={styles.modalInput}
                min={64}
                max={8192}
                value={canvasWidthPx || ''}
                onChange={(e) => handleDimensionInput('w', e.target.value)}
              />
            </label>
            <label className={styles.dimField}>
              <span className={styles.modalLabelText}>Height</span>
              <input
                type="number"
                className={styles.modalInput}
                min={64}
                max={8192}
                value={canvasHeightPx || ''}
                onChange={(e) => handleDimensionInput('h', e.target.value)}
              />
            </label>
          </div>
        </div>

        <div className={styles.presetsSection}>
          <p className={styles.sectionTitle}>Presets</p>
          <div className={styles.presetsScroll}>
            {presetsByPlatform.map(([platform, presets]) => (
              <div key={platform} className={styles.presetGroup}>
                <p className={styles.presetPlatform}>{platform}</p>
                <div className={styles.presetChips}>
                  {presets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className={
                        selectedPresetId === preset.id ? styles.presetChipActive : styles.presetChip
                      }
                      onClick={() => handlePickPreset(preset)}
                    >
                      <span className={styles.presetChipLabel}>{preset.label}</span>
                      <span className={styles.presetChipMeta}>
                        {preset.widthPx}×{preset.heightPx}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <label className={styles.modalLabel}>
          <span className={styles.modalLabelText}>Creative brief</span>
          <textarea
            className={styles.textarea}
            rows={5}
            maxLength={MAX_CREATIVE_BRIEF_CHARS}
            value={creativeBrief}
            onChange={(e) =>
              dispatch(GraphicsBuilderActions.setCreateGraphicCreativeBriefDraft(e.target.value))
            }
            placeholder="Describe the graphic: headline, colors, layout, copy, URLs, event names…"
          />
          <p className={styles.hint}>Required. Sent to Cursor to generate TSX for this canvas.</p>
        </label>

        {formError ? <p className={styles.formError}>{formError}</p> : null}

        <div className={styles.modalActions}>
          <button
            type="button"
            className={styles.modalCancel}
            onClick={() => dispatch(GraphicsBuilderActions.closeCreateGraphicModal())}
            disabled={isGenerating}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.modalPrimary}
            onClick={() => void handleSubmitCreate()}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className={styles.spinIcon} aria-hidden />
                Starting…
              </>
            ) : (
              'Generate graphic'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  modalBackdrop: `fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4`,
  modalCard: `
    w-full max-w-lg max-h-[min(92vh,720px)] overflow-y-auto rounded-lg border border-gray-200 bg-white p-4 shadow-lg
  `,
  modalTitle: `text-sm font-semibold text-gray-900`,
  modalLabel: `mt-3 flex flex-col gap-1`,
  modalLabelText: `text-xs font-medium text-gray-700`,
  modalInput: `
    w-full rounded-md border border-gray-300 px-2 py-1.5 text-xs text-gray-900
    focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500
  `,
  textarea: `
    w-full rounded-md border border-gray-300 px-2 py-1.5 text-xs text-gray-900
    focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500
  `,
  hint: `text-[11px] text-gray-500`,
  dimSection: `mt-4`,
  sectionTitle: `text-xs font-semibold text-gray-900`,
  dimRow: `mt-2 grid grid-cols-2 gap-2`,
  dimField: `flex min-w-0 flex-col gap-1`,
  presetsSection: `mt-4`,
  presetsScroll: `mt-2 max-h-40 overflow-y-auto rounded-md border border-gray-100 bg-gray-50/80 p-2`,
  presetGroup: `mb-3 last:mb-0`,
  presetPlatform: `text-[11px] font-semibold uppercase tracking-wide text-gray-500`,
  presetChips: `mt-1 flex flex-wrap gap-1.5`,
  presetChip: `
    flex min-w-0 max-w-full flex-col items-start gap-0.5 rounded-md border border-gray-200 bg-white px-2 py-1.5 text-left
    hover:border-orange-300 hover:bg-orange-50/50
  `,
  presetChipActive: `
    flex min-w-0 max-w-full flex-col items-start gap-0.5 rounded-md border border-orange-500 bg-orange-50 px-2 py-1.5 text-left
  `,
  presetChipLabel: `text-[11px] font-semibold text-gray-900`,
  presetChipMeta: `text-[10px] font-medium text-gray-500`,
  modalActions: `mt-4 flex justify-end gap-2`,
  modalCancel: `
    rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-800 hover:bg-gray-50
  `,
  modalPrimary: `
    inline-flex items-center gap-1 rounded-md bg-orange-500 px-2 py-1 text-xs font-semibold text-white hover:bg-orange-600
    disabled:opacity-60
  `,
  spinIcon: `h-3 w-3 animate-spin`,
  formError: `mt-2 text-xs text-red-600`,
};
