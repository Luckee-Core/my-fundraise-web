'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { postExtractInvestorFirmProfile } from '@/api';
import type { InvestorFirmProfileExtraction } from '@/api/investors';
import { useAppDispatch, useAppSelector } from '@/store';
import type { UpdateInvestorBody } from '@/api/investors';
import { updateInvestorThunk } from '@/store/thunks/investors';
import { getWorkspaceUserId } from '@/utils/auth';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export const ImportInvestorFirmProfileModal = (props: Props) => {
  const { isOpen, onClose } = props;
  const dispatch = useAppDispatch();
  const investor = useAppSelector((state) => state.currentInvestor);
  const userId = getWorkspaceUserId();

  const [text, setText] = useState('');
  const [preview, setPreview] = useState<InvestorFirmProfileExtraction | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isApplying, setIsApplying] = useState(false);

  if (!isOpen) {
    return null;
  }

  const investorId = investor?.id ?? '';

  const handleExtract = async () => {
    const blob = text.trim();
    if (!blob || !investorId || !userId) {
      toast.error('Paste some text and ensure you are signed in.');
      return;
    }
    setIsExtracting(true);
    setPreview(null);
    const res = await postExtractInvestorFirmProfile({ investorId, userId, textBlob: blob });
    setIsExtracting(false);
    if (!res.success || !res.data) {
      toast.error(res.error ?? 'Extraction failed');
      return;
    }
    setPreview(res.data.extraction);
    toast.success('Extraction ready — review and apply.');
  };

  const handleApply = async () => {
    if (!investor || !preview) {
      return;
    }
    setIsApplying(true);
    const patch: UpdateInvestorBody = {};
    if (preview.suggestedName?.trim()) {
      patch.name = preview.suggestedName.trim();
    }
    if (preview.suggestedFirm !== null) {
      patch.firm = preview.suggestedFirm.trim() || null;
    }
    if (preview.thesisNotes !== null) {
      patch.thesisNotes = preview.thesisNotes.trim() || null;
    }
    if (preview.stageFocus !== null) {
      patch.stageFocus = preview.stageFocus.trim() || null;
    }
    if (preview.firmBio !== null) {
      patch.firmBio = preview.firmBio.trim() || null;
    }
    if (preview.firmInformation !== null) {
      patch.firmInformation = preview.firmInformation.trim() || null;
    }
    if (preview.investmentSectors !== null) {
      patch.investmentSectors = preview.investmentSectors.trim() || null;
    }
    if (preview.typicalCheckSize !== null) {
      patch.typicalCheckSize = preview.typicalCheckSize.trim() || null;
    }
    if (preview.officeAddress !== null) {
      patch.officeAddress = preview.officeAddress.trim() || null;
    }
    if (preview.website !== null) {
      patch.website = preview.website.trim() || null;
    }

    if (Object.keys(patch).length === 0) {
      toast.message('Nothing to apply — all extracted fields were empty.');
      setIsApplying(false);
      return;
    }

    const status = await dispatch(updateInvestorThunk(investor.id, patch));
    setIsApplying(false);
    if (status !== 200) {
      toast.error('Could not save investor profile.');
      return;
    }
    toast.success('Profile updated.');
    setText('');
    setPreview(null);
    onClose();
  };

  return (
    <div
      className={styles.modalOverlay}
      role="presentation"
      onClick={() => {
        if (!isExtracting && !isApplying) {
          onClose();
        }
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h3 className={styles.modalTitle}>Import fund profile from text</h3>
        <p className={styles.modalDescription}>
          Paste a website blurb, forward, or notes. We extract sectors, stage, check size, address, thesis, and
          narrative fields. Each run is logged as a three-table AI ledger on the server.
        </p>
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          placeholder="Paste firm / fund profile text here…"
          rows={10}
          className={styles.modalTextarea}
          disabled={isExtracting}
        />
        {preview ? (
          <div className={styles.preview}>
            <p className={styles.previewTitle}>Preview</p>
            <dl className={styles.previewList}>
              <PreviewRow label="Name" value={preview.suggestedName} />
              <PreviewRow label="Firm" value={preview.suggestedFirm} />
              <PreviewRow label="Bio" value={preview.firmBio} />
              <PreviewRow label="Other info" value={preview.firmInformation} />
              <PreviewRow label="Sectors" value={preview.investmentSectors} />
              <PreviewRow label="Stage" value={preview.stageFocus} />
              <PreviewRow label="Typical check" value={preview.typicalCheckSize} />
              <PreviewRow label="Address" value={preview.officeAddress} />
              <PreviewRow label="Thesis" value={preview.thesisNotes} />
              <PreviewRow label="Website" value={preview.website} />
            </dl>
          </div>
        ) : null}
        <div className={styles.modalActions}>
          <button type="button" className={styles.modalCancelButton} onClick={onClose} disabled={isExtracting}>
            Close
          </button>
          {!preview ? (
            <button
              type="button"
              className={styles.modalSubmitButton}
              disabled={isExtracting || !text.trim()}
              onClick={() => void handleExtract()}
            >
              {isExtracting ? 'Extracting…' : 'Extract with AI'}
            </button>
          ) : (
            <button
              type="button"
              className={styles.modalSubmitButton}
              disabled={isApplying}
              onClick={() => void handleApply()}
            >
              {isApplying ? 'Applying…' : 'Apply to investor'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const PreviewRow = (props: { label: string; value: string | null }) => {
  const { label, value } = props;
  if (!value) {
    return null;
  }
  return (
    <div className={styles.previewRow}>
      <dt className={styles.previewLabel}>{label}</dt>
      <dd className={styles.previewValue}>{value}</dd>
    </div>
  );
};

const styles = {
  modalOverlay: `fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4`,
  modal: `bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto`,
  modalTitle: `text-lg font-semibold text-gray-900 px-6 pt-6 pb-2`,
  modalDescription: `text-sm text-gray-600 px-6 pb-4`,
  modalTextarea: `
    mx-6 w-[calc(100%-3rem)] px-3 py-2 border border-gray-300 rounded text-sm resize-none font-mono
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
  `,
  preview: `mx-6 mb-4 rounded border border-gray-200 bg-gray-50 p-3`,
  previewTitle: `text-xs font-semibold uppercase tracking-wide text-gray-600 mb-2`,
  previewList: `space-y-2`,
  previewRow: `grid grid-cols-[7rem_1fr] gap-2 text-sm`,
  previewLabel: `text-gray-500`,
  previewValue: `text-gray-900 whitespace-pre-wrap`,
  modalActions: `
    flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200
  `,
  modalCancelButton: `
    px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded
    hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
    disabled:opacity-50 disabled:cursor-not-allowed
  `,
  modalSubmitButton: `
    px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded
    hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
    disabled:bg-gray-300 disabled:cursor-not-allowed
  `,
};
