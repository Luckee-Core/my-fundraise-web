'use client';

import { MoreHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatDateMedium } from '@/utils/date-time';
import { getInvestorStatusLabel } from '@/packages/investors/utils';
import { INVESTOR_STATUSES, type InvestorStatus } from '@/model/investor/InvestorStatus';
import { useAppDispatch, useAppSelector } from '@/store';
import { InvestorBuilderActions } from '@/store/builders';
import { deleteInvestorThunk, updateInvestorThunk } from '@/store/thunks/investors';
import { InvestorDetailHeaderOverflowMenu } from './overflow-menu';

export const InvestorDetailHeader = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const investor = useAppSelector((state) => state.currentInvestor);
  const isEditing = useAppSelector((state) => state.investorBuilder.isEditing);
  const isSaving = useAppSelector((state) => state.investorBuilder.isSaving);
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState('');
  const [firm, setFirm] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<InvestorStatus>('not_contacted');
  const menuRef = useRef<HTMLDivElement | null>(null);

  const syncDraftFromInvestor = () => {
    if (!investor) {
      return;
    }
    setName(investor.name);
    setFirm(investor.firm);
    setWebsite(investor.website);
    setStatus(investor.status);
  };

  useEffect(() => {
    if (!investor || isEditing) {
      return;
    }
    setName(investor.name);
    setFirm(investor.firm);
    setWebsite(investor.website);
    setStatus(investor.status);
  }, [investor, isEditing]);

  useEffect(() => {
    setMenuOpen(false);
  }, [investor?.id]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [menuOpen]);

  const handleStartEdit = () => {
    syncDraftFromInvestor();
    dispatch(InvestorBuilderActions.setIsEditing(true));
  };

  const handleCancelEdit = () => {
    dispatch(InvestorBuilderActions.setIsEditing(false));
    syncDraftFromInvestor();
  };

  const handleSave = async () => {
    if (!investor) {
      return;
    }
    const trimmedName = name.trim();
    if (!trimmedName) {
      return;
    }
    dispatch(InvestorBuilderActions.setIsSaving(true));
    const saveStatus = await dispatch(
      updateInvestorThunk(investor.id, {
        name: trimmedName,
        firm: firm.trim() || null,
        website: website.trim() || null,
        status,
      })
    );
    dispatch(InvestorBuilderActions.setIsSaving(false));
    if (saveStatus === 200) {
      dispatch(InvestorBuilderActions.setIsEditing(false));
    }
  };

  const handleDelete = async () => {
    if (!investor) {
      return;
    }
    const ok = window.confirm(`Delete investor “${investor.name}” and all contacts?`);
    if (!ok) {
      return;
    }
    const delStatus = await dispatch(deleteInvestorThunk(investor.id));
    if (delStatus === 200) {
      router.push('/investors');
    }
  };

  if (!investor) {
    return null;
  }

  const websiteHref = (() => {
    const raw = investor.website.trim();
    if (!raw) {
      return '';
    }
    if (/^https?:\/\//i.test(raw)) {
      return raw;
    }
    return `https://${raw}`;
  })();

  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>
        <div className={styles.left}>
          {!isEditing ? (
            <>
              <h1 className={styles.title}>{investor.name}</h1>
              <p className={styles.sub}>{investor.firm || 'No firm'}</p>
              <div className={styles.metaRow}>
                <span className={styles.statusPill}>{getInvestorStatusLabel(investor.status)}</span>
                <span className={styles.meta}>
                  Created {formatDateMedium(investor.createdAt)}
                  <span className={styles.metaSep}>·</span>
                  Updated {formatDateMedium(investor.updatedAt)}
                </span>
              </div>
              {websiteHref ? (
                <a href={websiteHref} className={styles.websiteLink} target="_blank" rel="noopener noreferrer">
                  {investor.website.trim()}
                </a>
              ) : null}
            </>
          ) : (
            <div className={styles.editGrid}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="inv-detail-name">
                  Name
                </label>
                <input
                  id="inv-detail-name"
                  className={styles.input}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                  }}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="inv-detail-status">
                  Status
                </label>
                <select
                  id="inv-detail-status"
                  className={styles.select}
                  value={status}
                  onChange={(e) => {
                    setStatus(e.target.value as InvestorStatus);
                  }}
                >
                  {INVESTOR_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {getInvestorStatusLabel(s)}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="inv-detail-firm">
                  Firm
                </label>
                <input
                  id="inv-detail-firm"
                  className={styles.input}
                  value={firm}
                  onChange={(e) => {
                    setFirm(e.target.value);
                  }}
                />
              </div>
              <div className={styles.fieldFull}>
                <label className={styles.label} htmlFor="inv-detail-website">
                  Website
                </label>
                <input
                  id="inv-detail-website"
                  type="url"
                  className={styles.input}
                  placeholder="https://…"
                  value={website}
                  onChange={(e) => {
                    setWebsite(e.target.value);
                  }}
                />
              </div>
            </div>
          )}
        </div>
        {!isEditing ? (
          <div className={styles.menuWrap} ref={menuRef}>
            <button
              type="button"
              className={styles.menuTrigger}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Investor actions"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <MoreHorizontal className={styles.menuTriggerIcon} aria-hidden />
            </button>
            {menuOpen ? (
              <InvestorDetailHeaderOverflowMenu
                onEdit={handleStartEdit}
                onDelete={() => void handleDelete()}
                onClose={() => setMenuOpen(false)}
              />
            ) : null}
          </div>
        ) : (
          <div className={styles.editActions}>
            <button type="button" className={styles.secondary} onClick={handleCancelEdit}>
              Cancel
            </button>
            <button
              type="button"
              className={styles.primary}
              disabled={isSaving || !name.trim()}
              onClick={() => void handleSave()}
            >
              {isSaving ? 'Saving…' : 'Save'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  wrap: `shrink-0`,
  bar: `
    flex flex-wrap items-start justify-between gap-3
  `,
  left: `
    flex min-w-0 flex-1 flex-col gap-2
  `,
  title: `
    text-base font-semibold leading-tight text-gray-900
  `,
  sub: `
    text-sm text-gray-600
  `,
  metaRow: `
    flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-600
  `,
  statusPill: `
    inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-800
  `,
  meta: `
    text-gray-500
  `,
  metaSep: `
    mx-1 text-gray-300
  `,
  websiteLink: `
    mt-1 inline-block text-sm font-medium text-blue-600 hover:text-blue-800 break-all
  `,
  editGrid: `
    grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2
  `,
  fieldFull: `
    flex flex-col gap-1 sm:col-span-2
  `,
  field: `
    flex flex-col gap-1
  `,
  label: `
    text-xs font-medium text-gray-600
  `,
  input: `
    rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
  select: `
    rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
  menuWrap: `relative shrink-0`,
  menuTrigger: `
    inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-200/90 bg-transparent
    text-gray-700 hover:bg-gray-200/40
  `,
  menuTriggerIcon: `h-4 w-4`,
  editActions: `
    flex shrink-0 flex-wrap items-center gap-2
  `,
  secondary: `
    rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700
    hover:bg-gray-50
  `,
  primary: `
    rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white
    hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50
  `,
};
