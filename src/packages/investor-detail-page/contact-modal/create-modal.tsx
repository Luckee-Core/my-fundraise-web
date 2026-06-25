'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useAppDispatch } from '@/store';
import { createInvestorContactThunk } from '@/store/thunks/investor-contacts';

type Props = {
  investorId: string;
  isOpen: boolean;
  onClose: () => void;
};

export const InvestorContactCreateModal = (props: Props) => {
  const { investorId, isOpen, onClose } = props;
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    setName('');
    setEmail('');
    setRole('');
    setIsSubmitting(false);
  }, [isOpen]);

  if (!isOpen) {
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
    if (!investorId) {
      toast.error('No investor selected.');
      return;
    }

    setIsSubmitting(true);
    try {
      const status = await dispatch(
        createInvestorContactThunk({
          investorId,
          name: trimmedName,
          email: trimmedEmail,
          role: role.trim() || null,
        })
      );
      if (status === 200) {
        onClose();
        return;
      }
      if (status === 400) {
        toast.error('Name and email are required.');
        return;
      }
      toast.error('Could not save the contact. Try again.');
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
        aria-labelledby="inv-contact-create-title"
      >
        <div className={styles.header}>
          <h2 id="inv-contact-create-title" className={styles.title}>
            Add contact
          </h2>
          <p className={styles.subtitle}>Save someone at this firm for follow-up.</p>
        </div>

        <div className={styles.content}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-contact-create-name">
              Name
            </label>
            <input
              id="inv-contact-create-name"
              className={styles.input}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-contact-create-email">
              Email
            </label>
            <input
              id="inv-contact-create-email"
              type="email"
              className={styles.input}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="inv-contact-create-role">
              Role
            </label>
            <input
              id="inv-contact-create-role"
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
