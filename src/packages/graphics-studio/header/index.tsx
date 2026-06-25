'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MoreHorizontal } from 'lucide-react';
import { GRAPHICS_PATH } from '@/config/routes';
import { useAppDispatch, useAppSelector } from '@/store';
import { deleteGraphicThunk } from '@/store/thunks/graphics';
import { GraphicsStudioEditModal } from './edit-graphic-modal';

/**
 * Studio header: title, dimensions, edit/delete menu.
 */
export const GraphicsStudioHeader = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const graphic = useAppSelector((s) => s.currentGraphic);

  const [menuOpen, setMenuOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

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

  const onDelete = () => {
    void (async () => {
      setMenuOpen(false);
      if (!graphic.id) return;
      if (!window.confirm('Delete this graphic? This cannot be undone.')) {
        return;
      }
      const status = await dispatch(deleteGraphicThunk(graphic.id));
      if (status === 200) {
        void router.push(GRAPHICS_PATH);
      }
    })();
  };

  const title = graphic.title.trim() || 'Untitled';
  const dimLabel = `${graphic.canvasWidthPx}×${graphic.canvasHeightPx}px`;

  return (
    <>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.meta}>{dimLabel}</p>
        </div>
        <div ref={menuRef} className={styles.menuWrap}>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label="Graphic menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <MoreHorizontal className={styles.menuIcon} aria-hidden />
          </button>
          {menuOpen ? (
            <div className={styles.dropdown} role="menu">
              <button
                type="button"
                className={styles.menuItem}
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  setEditOpen(true);
                }}
              >
                Edit details
              </button>
              <div className={styles.menuDivider} aria-hidden />
              <button type="button" className={styles.menuItemDanger} role="menuitem" onClick={onDelete}>
                Delete
              </button>
            </div>
          ) : null}
        </div>
      </header>
      <GraphicsStudioEditModal open={editOpen} onClose={() => setEditOpen(false)} />
    </>
  );
};

const styles = {
  header: `flex items-start justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3`,
  titleBlock: `min-w-0`,
  title: `truncate text-sm font-semibold text-gray-900`,
  meta: `mt-0.5 text-xs text-gray-500`,
  menuWrap: `relative shrink-0`,
  menuBtn: `
    inline-flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 bg-white text-gray-600
    hover:bg-gray-50
  `,
  menuIcon: `h-4 w-4`,
  dropdown: `absolute right-0 top-full z-20 mt-1 min-w-[140px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg`,
  menuItem: `flex w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50`,
  menuDivider: `my-1 border-t border-gray-100`,
  menuItemDanger: `flex w-full px-3 py-2 text-left text-xs text-red-600 hover:bg-red-50`,
};
