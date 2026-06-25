'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';

type PitchDeckSectionProps = {
  slideNumber: number;
  slideId: string;
  title: string;
  description: string;
  form: ReactNode;
  preview: ReactNode;
  guidance: ReactNode;
  guidanceVersionCount?: number;
  guidanceLoading?: boolean;
};

export const PitchDeckSection = (props: PitchDeckSectionProps) => {
  const {
    slideNumber,
    slideId,
    title,
    description,
    form,
    preview,
    guidance,
    guidanceVersionCount = 0,
    guidanceLoading = false,
  } = props;
  const [isGuidanceOpen, setIsGuidanceOpen] = useState(false);

  return (
    <section className={styles.section} id={slideId}>
      <header className={styles.header}>
        <span className={styles.number}>{String(slideNumber).padStart(2, '0')}</span>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
      </header>

      <div className={styles.content}>
        <div className={styles.formPanel}>{form}</div>
        <div className={styles.previewPanel}>{preview}</div>
      </div>

      <div className={styles.guidanceRow}>
        <button
          type="button"
          className={styles.guidanceToggle}
          onClick={() => setIsGuidanceOpen((prev) => !prev)}
        >
          <span className={styles.guidanceLabel}>
            AI Guidance
            {guidanceVersionCount > 0 ? (
              <span className={styles.guidanceBadge}>
                {guidanceVersionCount} version{guidanceVersionCount === 1 ? '' : 's'}
              </span>
            ) : null}
            {guidanceLoading ? <span className={styles.guidanceLoading}>Loading...</span> : null}
          </span>
          <ChevronDown
            className={`${styles.guidanceIcon} ${
              isGuidanceOpen ? styles.guidanceIconOpen : ''
            }`}
          />
        </button>
        {isGuidanceOpen ? <div className={styles.guidanceContent}>{guidance}</div> : null}
      </div>
    </section>
  );
};

const styles = {
  section: `
    rounded-xl border border-gray-200 bg-white
  `,
  header: `
    border-b border-gray-100 px-5 py-4
    grid grid-cols-[auto_1fr] gap-x-3 gap-y-1
  `,
  number: `
    row-span-2 self-center
    text-xs font-semibold tracking-wide text-orange-600
  `,
  title: `
    col-start-2
    text-base font-semibold text-gray-900
  `,
  description: `
    col-start-2
    mt-1 text-xs text-gray-500
  `,
  content: `
    grid grid-cols-1 gap-6 p-5
    lg:grid-cols-[minmax(320px,42%)_minmax(0,58%)]
  `,
  formPanel: `
    min-w-0
  `,
  previewPanel: `
    min-w-0
  `,
  guidanceRow: `
    mt-4 border border-gray-200 rounded-lg overflow-hidden
  `,
  guidanceToggle: `
    w-full px-4 py-2.5
    flex items-center justify-between
    text-left text-xs text-gray-600 hover:bg-gray-50
  `,
  guidanceLabel: `
    inline-flex items-center gap-2
  `,
  guidanceBadge: `
    rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-medium text-orange-700
  `,
  guidanceLoading: `
    text-[10px] text-gray-500
  `,
  guidanceIcon: `
    h-3.5 w-3.5 text-gray-500 transition-transform
  `,
  guidanceIconOpen: `
    rotate-180
  `,
  guidanceContent: `
    px-4 pb-4
  `,
};
