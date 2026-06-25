'use client';

import { Check, Copy } from 'lucide-react';
import type { PitchDeckSlideKey } from '@/model/pitch-deck';
import type { PitchDeckGuidanceEvidence } from '@/model/pitch-deck';

type SlideGuidancePanelProps = {
  slideKey: PitchDeckSlideKey;
};

const getSourceEmoji = (sourceType: string): string => {
  if (sourceType === 'transcript_data_point') return '📝';
  if (sourceType === 'pitch_deck_feedback') return '🎯';
  return '📊';
};

type HardcodedGuidance = {
  evidence: PitchDeckGuidanceEvidence[];
  guidance: string;
  copyBlocks: string[];
};

const DEFAULT_GUIDANCE: HardcodedGuidance = {
  evidence: [
    {
      sourceType: 'transcript_data_point',
      sourceId: 'cover-sequoia-teardown',
      content:
        'The best cover slides feel like a billboard - one image, one line, instant clarity.',
      tags: ['design', 'sequoia'],
      sourceContext: 'Sequoia Deck Teardown',
    },
    {
      sourceType: 'pitch_deck_feedback',
      sourceId: 'cover-investor-panel',
      content: 'Founders over-explain on slide 1. Let the tagline do the work.',
      tags: ['messaging'],
      sourceContext: 'Angel Investor Panel',
      feedbackType: 'messaging',
    },
  ],
  guidance:
    'Think billboard, not brochure. Based on Sequoia-style teardowns, the strongest cover slides have a single powerful line and zero clutter. Your purpose statement can move to the narrative - the cover just needs to hook.',
  copyBlocks: [
    'Build, launch, and operate - all in one place',
    'Stop juggling tools. Start building your company.',
  ],
};

const HARD_CODED_GUIDANCE_BY_SLIDE: Record<PitchDeckSlideKey, HardcodedGuidance> = {
  cover: DEFAULT_GUIDANCE,
  problem: DEFAULT_GUIDANCE,
  solution: DEFAULT_GUIDANCE,
  market: DEFAULT_GUIDANCE,
  how_it_works: DEFAULT_GUIDANCE,
  business_model: DEFAULT_GUIDANCE,
  go_to_market: DEFAULT_GUIDANCE,
  competition: DEFAULT_GUIDANCE,
  team: DEFAULT_GUIDANCE,
  traction: DEFAULT_GUIDANCE,
  ask: DEFAULT_GUIDANCE,
  back_cover: DEFAULT_GUIDANCE,
};

export const SlideGuidancePanel = (props: SlideGuidancePanelProps) => {
  const { slideKey } = props;
  const hardcoded = HARD_CODED_GUIDANCE_BY_SLIDE[slideKey] ?? DEFAULT_GUIDANCE;

  const handleCopy = async (text: string) => {
    if (!text.trim()) return;
    await navigator.clipboard.writeText(text);
  };

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        <div className={styles.column}>
          <p className={styles.columnLabel}>Based On</p>
          {hardcoded.evidence.slice(0, 6).map((evidence, index) => (
            <div key={`${evidence.sourceId}-${index}`} className={styles.evidenceCard}>
              <div className={styles.evidenceHeader}>
                <span>{getSourceEmoji(evidence.sourceType)}</span>
                <p className={styles.evidenceSource}>{evidence.sourceContext ?? evidence.sourceType}</p>
              </div>
              <p className={styles.evidenceText}>{evidence.content}</p>
              {evidence.tags?.length ? (
                <div className={styles.tags}>
                  {evidence.tags.slice(0, 3).map((tag) => (
                    <span key={`${evidence.sourceId}-${tag}`} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <div className={styles.column}>
          <p className={styles.columnLabel}>Guidance</p>
          <div className={styles.guidanceCard}>
            <p className={styles.guidanceText}>{hardcoded.guidance}</p>
            <button
              type="button"
              className={styles.copyButton}
              onClick={() => handleCopy(hardcoded.guidance)}
            >
              <Copy className={styles.copyIcon} />
              Copy
            </button>
          </div>
        </div>

        <div className={styles.column}>
          <p className={styles.columnLabel}>Ready To Copy</p>
          {hardcoded.copyBlocks.map((block, index) => (
            <div key={`${index}-${block.slice(0, 16)}`} className={styles.copyBlockCard}>
              <p className={styles.copyBlockText}>{block}</p>
              <button
                type="button"
                className={styles.copyButtonSecondary}
                onClick={() => handleCopy(block)}
              >
                <Check className={styles.copyIcon} />
                Copy block
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: `
    mt-2 rounded-md border border-gray-200 bg-white p-3
  `,
  grid: `
    grid grid-cols-1 gap-3
    md:grid-cols-3
  `,
  column: `
    min-w-0
  `,
  columnLabel: `
    inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-gray-500
  `,
  evidenceCard: `
    mt-2 rounded border border-gray-200 bg-gray-50 p-2
  `,
  evidenceHeader: `
    flex items-center gap-1.5
  `,
  evidenceSource: `
    text-[10px] font-medium uppercase tracking-wide text-gray-500 truncate
  `,
  evidenceText: `
    mt-1 text-xs text-gray-700 line-clamp-3
  `,
  tags: `
    mt-1 flex flex-wrap gap-1
  `,
  tag: `
    rounded bg-white px-1.5 py-0.5 text-[9px] text-gray-500
  `,
  guidanceCard: `
    mt-2 rounded border border-gray-200 bg-gray-50 p-2
  `,
  guidanceText: `
    text-xs leading-relaxed text-gray-800 whitespace-pre-wrap
  `,
  copyButton: `
    mt-2 inline-flex items-center gap-1 rounded border border-gray-300 bg-white px-2 py-1 text-xs text-gray-700
    hover:bg-gray-50
  `,
  copyIcon: `
    h-3 w-3
  `,
  copyBlockCard: `
    mt-2 rounded border border-gray-200 bg-gray-50 p-2
  `,
  copyBlockText: `
    text-xs leading-relaxed text-gray-800 whitespace-pre-wrap
  `,
  copyButtonSecondary: `
    mt-1 inline-flex items-center gap-1 rounded border border-gray-300 bg-white px-2 py-1 text-xs text-gray-700
    hover:bg-gray-50
  `,
};
