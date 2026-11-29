'use client';

import { startTransition, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MoreHorizontal } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { getGraphicGenerationStatus } from '@/api/graphics';
import { GRAPHICS_STUDIO_PATH } from '@/config/routes';
import { deleteGraphicThunk, generateGraphicTsxThunk, openGraphicStudioByIdThunk } from '@/store/thunks/graphics';
import { formatDateMedium } from '@/utils/date-time/formatDateMedium';

type GraphicsTableRowProps = {
  graphicId: string;
};

const DROPDOWN_MIN_WIDTH_PX = 140;

type MenuPosition = {
  top: number;
  left: number;
};

const statusLabel = (status: ReturnType<typeof getGraphicGenerationStatus>): string => {
  if (status === 'queued') return 'Queued';
  if (status === 'running') return 'Generating';
  if (status === 'failed') return 'Failed';
  if (status === 'complete') return 'Complete';
  return 'Draft';
};

const statusClass = (status: ReturnType<typeof getGraphicGenerationStatus>): string => {
  if (status === 'queued' || status === 'running') return styles.statusPending;
  if (status === 'failed') return styles.statusFailed;
  if (status === 'complete') return styles.statusComplete;
  return styles.statusDraft;
};

export const GraphicsTableRow = (props: GraphicsTableRowProps) => {
  const { graphicId } = props;
  const graphicsById = useAppSelector((s) => s.graphics);
  const graphic = useMemo(
    () => graphicsById[graphicId],
    [graphicsById, graphicId],
  );
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [menuPos, setMenuPos] = useState<MenuPosition | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const updateMenuPos = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMenuPos({
      top: rect.bottom + 4,
      left: Math.max(8, rect.right - DROPDOWN_MIN_WIDTH_PX),
    });
  }, []);

  useLayoutEffect(() => {
    if (!menuOpen) {
      setMenuPos(null);
      return;
    }
    updateMenuPos();
    window.addEventListener('resize', updateMenuPos);
    window.addEventListener('scroll', updateMenuPos, true);
    return () => {
      window.removeEventListener('resize', updateMenuPos);
      window.removeEventListener('scroll', updateMenuPos, true);
    };
  }, [menuOpen, updateMenuPos]);

  useEffect(() => {
    if (!menuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [menuOpen]);

  if (!graphic) return null;

  const generationStatus = getGraphicGenerationStatus(graphic.metadata);
  const creativeBrief =
    typeof graphic.metadata.creativeBrief === 'string' ? graphic.metadata.creativeBrief.trim() : '';
  const isGenerationInProgress =
    generationStatus === 'queued' || generationStatus === 'running';
  const canRetry = Boolean(creativeBrief) && !isGenerationInProgress && !isRetrying;

  const handleOpenStudio = () => {
    setMenuOpen(false);
    void (async () => {
      const code = await dispatch(openGraphicStudioByIdThunk(graphicId));
      if (code !== 200) {
        return;
      }
      startTransition(() => {
        router.push(GRAPHICS_STUDIO_PATH);
      });
    })();
  };

  const onRetry = () => {
    void (async () => {
      if (!canRetry) return;
      setMenuOpen(false);
      setIsRetrying(true);
      const status = await dispatch(
        generateGraphicTsxThunk({ graphicId, creativeBrief }),
      );
      setIsRetrying(false);
      if (status !== 200) {
        window.alert('Could not retry generation');
      }
    })();
  };

  const onDelete = () => {
    void (async () => {
      setMenuOpen(false);
      if (!window.confirm('Delete this graphic? This cannot be undone.')) {
        return;
      }
      const status = await dispatch(deleteGraphicThunk(graphicId));
      if (status !== 200) {
        window.alert('Could not delete graphic');
      }
    })();
  };

  return (
    <tr className={styles.tr}>
      <td className={styles.td}>
        <button type="button" className={styles.titleLink} onClick={handleOpenStudio}>
          {graphic.title || 'Untitled'}
        </button>
      </td>
      <td className={styles.tdMuted}>
        {graphic.canvasWidthPx}×{graphic.canvasHeightPx}
      </td>
      <td className={styles.tdMuted}>
        <span className={statusClass(generationStatus)}>{statusLabel(generationStatus)}</span>
      </td>
      <td className={styles.tdMuted}>{formatDateMedium(graphic.updatedAt)}</td>
      <td className={styles.tdActions}>
        <div ref={menuRef} className={styles.menuWrap}>
          <button
            ref={buttonRef}
            type="button"
            className={styles.ellipsisBtn}
            aria-label="Graphic actions"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((open) => {
                const next = !open;
                if (next) updateMenuPos();
                return next;
              });
            }}
          >
            <MoreHorizontal className={styles.ellipsisIcon} aria-hidden />
          </button>
          {menuOpen && menuPos ? (
            <div
              className={styles.dropdown}
              style={{ top: menuPos.top, left: menuPos.left }}
              role="menu"
            >
              <button type="button" className={styles.menuItem} role="menuitem" onClick={handleOpenStudio}>
                Open studio
              </button>
              <button
                type="button"
                className={canRetry ? styles.menuItem : styles.menuItemDisabled}
                role="menuitem"
                disabled={!canRetry}
                onClick={onRetry}
              >
                {isRetrying ? 'Retrying…' : 'Retry generation'}
              </button>
              <div className={styles.menuDivider} aria-hidden />
              <button type="button" className={styles.menuItemDanger} role="menuitem" onClick={onDelete}>
                Delete
              </button>
            </div>
          ) : null}
        </div>
      </td>
    </tr>
  );
};

const styles = {
  tr: `hover:bg-gray-50 transition-colors border-b border-gray-200 last:border-b-0`,
  td: `px-3 py-2 align-top text-sm text-gray-900`,
  tdMuted: `px-3 py-2 align-top text-sm text-gray-500 whitespace-nowrap`,
  tdActions: `px-2 py-2 align-middle text-right w-[3rem]`,
  titleLink: `
    block w-full text-left font-semibold text-gray-900
    hover:text-orange-600 hover:underline cursor-pointer bg-transparent border-0 p-0
  `,
  statusPending: `inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800`,
  statusFailed: `inline-flex rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-700`,
  statusComplete: `inline-flex rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-800`,
  statusDraft: `inline-flex rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600`,
  menuWrap: `relative inline-flex`,
  ellipsisBtn: `
    inline-flex h-8 w-8 items-center justify-center rounded-md border border-gray-300
    bg-white text-gray-600 shadow-sm hover:bg-gray-50
  `,
  ellipsisIcon: `h-4 w-4`,
  dropdown: `fixed z-[200] min-w-[140px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg`,
  menuItem: `flex w-full items-center px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50`,
  menuItemDisabled: `
    flex w-full items-center px-3 py-2 text-left text-xs text-gray-400 cursor-not-allowed
  `,
  menuDivider: `my-1 border-t border-gray-100`,
  menuItemDanger: `flex w-full items-center px-3 py-2 text-left text-xs text-red-600 hover:bg-red-50`,
};
