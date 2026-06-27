import type { PitchDeckSlide, PitchDeckSlideTemplateKey } from '@/model/pitch-deck';

export type PitchDeckSlideApiRow = {
  id: string;
  pitch_deck_id: string;
  title: string;
  template_key: string | null;
  content_json: Record<string, unknown>;
  position: number;
  created_at: string;
  updated_at: string;
};

export const toPitchDeckSlide = (row: PitchDeckSlideApiRow): PitchDeckSlide => ({
  id: row.id,
  pitchDeckId: row.pitch_deck_id,
  title: row.title,
  templateKey: row.template_key as PitchDeckSlideTemplateKey | null,
  contentJson: (row.content_json ?? { tsx: '' }) as PitchDeckSlide['contentJson'],
  position: row.position,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});
