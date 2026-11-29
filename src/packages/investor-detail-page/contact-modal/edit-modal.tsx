'use client';

import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '@/store';
import { updateInvestorContactThunk } from '@/store/thunks/investor-contacts';

type Props = {
  contactId: string;
  isOpen: boolean;
  onClose: () => void;
};

export const InvestorContactEditModal = (props: Props) => {
  const { contactId, isOpen, onClose } = props;
  const dispatch = useAppDispatch();
  const investorContacts = useAppSelector((state) => state.investorContacts);
  const row = useMemo(() => investorContacts[contactId], [investorContacts, contactId]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!row) {
      return;
    }
    setName(row.name);
    setEmail(row.email);
    setRole(row.role ?? '');
  }, [row]);

  if (!isOpen || !contactId) {
    return null;
  }

  if (!row) {
    return null;
  }

  const handleSubmit = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail || isSubmitting) {
      if (!trimmedName || !trimmedEmail) {
        toast.error('Name and email are required.');
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const status = await dispatch(
        updateInvestorContactThunk(contactId, {
          name: trimmedName,
          email: trimmedEmail,
          role: role.trim() || null,
        })
      );
      if (status === 200) {
        onClose();
        return;
      }
      toast.error('Could not save changes. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inv-contact-edit-title"
      >
        <div className={styles.header}>
          <h2 id="inv-contact-edit-title" className={styles.title}>
            Edit contact
          </h2>
          <p className={styles.subtitle}>Update how you refer to this person.</p>
        </div>

        <div className={styles.content}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-contact-edit-name">
              Name
            </label>
            <input
              id="inv-contact-edit-name"
              className={styles.input}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-contact-edit-email">
              Email
            </label>
            <input
              id="inv-contact-edit-email"
              type="email"
              className={styles.input}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-contact-edit-role">
              Role
            </label>
            <input
              id="inv-contact-edit-role"
              className={styles.input}
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
              }}
            />
          </div>
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.cancelButton} onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.saveButton}
            disabled={!name.trim() || !email.trim() || isSubmitting}
            onClick={() => void handleSubmit()}
          >
            {isSubmitting ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: `
    fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4
  `,
  modal: `
    w-full max-w-lg rounded-lg bg-white p-6 shadow-xl
  `,
  header: `
    mb-4
  `,
  title: `
    text-lg font-semibold text-gray-900
  `,
  subtitle: `
    mt-1 text-sm text-gray-500
  `,
  content: `
    space-y-4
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
  footer: `
    mt-6 flex justify-end gap-2
  `,
  cancelButton: `
    rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 cursor-pointer
    transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60
  `,
  saveButton: `
    rounded-md border-none bg-blue-600 px-4 py-2 text-sm font-medium text-white cursor-pointer
    transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60
  `,
};
