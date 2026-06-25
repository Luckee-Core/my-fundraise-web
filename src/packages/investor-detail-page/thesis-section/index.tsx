'use client';

import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { updateInvestorThunk } from '@/store/thunks/investors';
import type { Investor } from '@/model/investor';

type InnerProps = {
  investor: Investor;
};

const ThesisFields = (props: InnerProps) => {
  const { investor } = props;
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [stageFocus, setStageFocus] = useState(investor.stageFocus);
  const [thesisNotes, setThesisNotes] = useState(investor.thesisNotes);
  const [firmBio, setFirmBio] = useState(investor.firmBio);
  const [firmInformation, setFirmInformation] = useState(investor.firmInformation);
  const [investmentSectors, setInvestmentSectors] = useState(investor.investmentSectors);
  const [typicalCheckSize, setTypicalCheckSize] = useState(investor.typicalCheckSize);
  const [officeAddress, setOfficeAddress] = useState(investor.officeAddress);
  const [isSaving, setIsSaving] = useState(false);

  const syncFromInvestor = () => {
    setStageFocus(investor.stageFocus);
    setThesisNotes(investor.thesisNotes);
    setFirmBio(investor.firmBio);
    setFirmInformation(investor.firmInformation);
    setInvestmentSectors(investor.investmentSectors);
    setTypicalCheckSize(investor.typicalCheckSize);
    setOfficeAddress(investor.officeAddress);
  };

  const handleCancel = () => {
    syncFromInvestor();
    setIsEditing(false);
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    const status = await dispatch(
      updateInvestorThunk(investor.id, {
        thesisNotes: thesisNotes.trim() || null,
        stageFocus: stageFocus.trim() || null,
        firmBio: firmBio.trim() || null,
        firmInformation: firmInformation.trim() || null,
        investmentSectors: investmentSectors.trim() || null,
        typicalCheckSize: typicalCheckSize.trim() || null,
        officeAddress: officeAddress.trim() || null,
      })
    );
    setIsSaving(false);
    if (status !== 200) {
      return;
    }
    setIsEditing(false);
  };

  const read = (value: string, emptyLabel: string) => {
    const t = value.trim();
    if (!t) {
      return <span className={styles.muted}>{emptyLabel}</span>;
    }
    return <span className={styles.readText}>{t}</span>;
  };

  return (
    <div className={styles.panel}>
      <div className={styles.toolbar}>
        {!isEditing ? (
          <button type="button" className={styles.secondary} onClick={() => setIsEditing(true)}>
            Edit
          </button>
        ) : (
          <div className={styles.editActions}>
            <button type="button" className={styles.secondary} onClick={handleCancel}>
              Cancel
            </button>
            <button
              type="button"
              className={styles.primary}
              disabled={isSaving}
              onClick={() => void handleSaveProfile()}
            >
              {isSaving ? 'Saving…' : 'Save'}
            </button>
          </div>
        )}
      </div>

      {!isEditing ? (
        <>
          <div className={styles.readBlock}>
            <div className={styles.label}>Stage focus</div>
            <div className={styles.readBody}>{read(stageFocus, 'No stage focus')}</div>
          </div>
          <div className={styles.readBlock}>
            <div className={styles.label}>Thesis notes</div>
            <div className={styles.readBodyMultiline}>{read(thesisNotes, 'No thesis notes')}</div>
          </div>
          <div className={styles.readBlock}>
            <div className={styles.label}>Firm bio</div>
            <div className={styles.readBodyMultiline}>{read(firmBio, 'No firm bio')}</div>
          </div>
          <div className={styles.readBlock}>
            <div className={styles.label}>Firm information</div>
            <div className={styles.readBodyMultiline}>{read(firmInformation, 'No firm information')}</div>
          </div>
          <div className={styles.readBlock}>
            <div className={styles.label}>Investment sectors</div>
            <div className={styles.readBodyMultiline}>{read(investmentSectors, 'No sectors')}</div>
          </div>
          <div className={styles.readBlock}>
            <div className={styles.label}>Typical check size</div>
            <div className={styles.readBody}>{read(typicalCheckSize, '—')}</div>
          </div>
          <div className={styles.readBlock}>
            <div className={styles.label}>Office address</div>
            <div className={styles.readBody}>{read(officeAddress, '—')}</div>
          </div>
        </>
      ) : (
        <>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-stage-focus">
              Stage focus
            </label>
            <input
              id="inv-stage-focus"
              className={styles.input}
              value={stageFocus}
              onChange={(e) => {
                setStageFocus(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-thesis-notes">
              Thesis notes
            </label>
            <textarea
              id="inv-thesis-notes"
              className={styles.textarea}
              rows={5}
              value={thesisNotes}
              onChange={(e) => {
                setThesisNotes(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-firm-bio">
              Firm bio
            </label>
            <textarea
              id="inv-firm-bio"
              className={styles.textarea}
              rows={4}
              value={firmBio}
              onChange={(e) => {
                setFirmBio(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-firm-information">
              Firm information
            </label>
            <textarea
              id="inv-firm-information"
              className={styles.textarea}
              rows={4}
              value={firmInformation}
              onChange={(e) => {
                setFirmInformation(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-investment-sectors">
              Investment sectors
            </label>
            <textarea
              id="inv-investment-sectors"
              className={styles.textarea}
              rows={3}
              value={investmentSectors}
              onChange={(e) => {
                setInvestmentSectors(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-typical-check">
              Typical check size
            </label>
            <input
              id="inv-typical-check"
              className={styles.input}
              value={typicalCheckSize}
              onChange={(e) => {
                setTypicalCheckSize(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-office-address">
              Office address
            </label>
            <input
              id="inv-office-address"
              className={styles.input}
              value={officeAddress}
              onChange={(e) => {
                setOfficeAddress(e.target.value);
              }}
            />
          </div>
        </>
      )}
    </div>
  );
};

export const InvestorDetailThesisSection = () => {
  const investor = useAppSelector((state) => state.currentInvestor);

  if (!investor) {
    return null;
  }

  return <ThesisFields key={`${investor.id}-${investor.updatedAt}`} investor={investor} />;
};

const styles = {
  panel: ``,
  toolbar: `
    flex justify-end
  `,
  editActions: `
    flex flex-wrap items-center gap-2
  `,
  secondary: `
    rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700
    hover:bg-gray-50
  `,
  primary: `
    rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white
    hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50
  `,
  readBlock: `
    mt-4 flex flex-col gap-1
  `,
  readBody: `
    text-sm text-gray-900
  `,
  readBodyMultiline: `
    text-sm text-gray-900 whitespace-pre-wrap
  `,
  readText: `
    text-sm text-gray-900
  `,
  muted: `
    text-sm text-gray-400
  `,
  field: `
    mt-4 flex flex-col gap-1
  `,
  label: `
    text-xs font-medium text-gray-600
  `,
  input: `
    rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
  textarea: `
    rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900
    focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
};
