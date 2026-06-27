import type { PitchDeckSlideTemplateKey } from '@/model/pitch-deck';
import { buildBlankSlideTemplateTsx, buildSlideTemplateTsx } from './build-slide-template-tsx';

export type PitchDeckSlideTemplateCatalogEntry = {
  key: PitchDeckSlideTemplateKey;
  label: string;
  description: string;
};

export const PITCH_DECK_SLIDE_TEMPLATE_CATALOG: PitchDeckSlideTemplateCatalogEntry[] = [
  { key: 'cover', label: 'Cover', description: 'Company name, tagline, contact' },
  { key: 'problem', label: 'Problem', description: 'Who has the problem and why it matters' },
  { key: 'solution', label: 'Solution', description: 'What you build and how it helps' },
  { key: 'market', label: 'Market', description: 'TAM, SAM, SOM' },
  { key: 'how_it_works', label: 'How it works', description: 'Product mechanics' },
  { key: 'business_model', label: 'Business model', description: 'Revenue streams' },
  { key: 'go_to_market', label: 'Go to market', description: 'Distribution and sales motion' },
  { key: 'competition', label: 'Competition', description: 'Alternatives and differentiation' },
  { key: 'team', label: 'Team', description: 'Founders and relevant experience' },
  { key: 'traction', label: 'Traction', description: 'Progress and milestones' },
  { key: 'ask', label: 'Ask', description: 'Raise amount and use of funds' },
  { key: 'back_cover', label: 'Back cover', description: 'Closing tagline and contact' },
];

const TEMPLATE_TSX: Record<PitchDeckSlideTemplateKey, string> = {
  cover: buildSlideTemplateTsx('Company name', ['Your tagline here.', 'Contact info']),
  problem: buildSlideTemplateTsx('The problem', ['Who has it.', 'Why it exists.', 'Cost of the status quo.']),
  solution: buildSlideTemplateTsx('Our solution', ['What we build.', 'How it is different.', 'Outcome for customers.']),
  market: buildSlideTemplateTsx('Market', ['TAM', 'SAM', 'SOM']),
  how_it_works: buildSlideTemplateTsx('How it works', ['Step one.', 'Step two.', 'Step three.']),
  business_model: buildSlideTemplateTsx('Business model', ['Revenue stream one.', 'Revenue stream two.']),
  go_to_market: buildSlideTemplateTsx('Go to market', ['Initial wedge.', 'Expansion plan.']),
  competition: buildSlideTemplateTsx('Competition', ['Incumbent approach.', 'Our advantage.']),
  team: buildSlideTemplateTsx('Team', ['Founder background.', 'Relevant experience.']),
  traction: buildSlideTemplateTsx('Traction', ['Key milestone.', 'Current status.']),
  ask: buildSlideTemplateTsx('$X raise', ['Inflection point.', 'Use of funds.']),
  back_cover: buildSlideTemplateTsx('Thank you', ['Tagline.', 'Contact info.']),
};

export const getPitchDeckSlideTemplateTsx = (
  templateKey: PitchDeckSlideTemplateKey | null
): string => {
  if (!templateKey) return buildBlankSlideTemplateTsx();
  return TEMPLATE_TSX[templateKey] ?? buildBlankSlideTemplateTsx();
};

export const getPitchDeckSlideTemplateLabel = (
  templateKey: PitchDeckSlideTemplateKey | null
): string => {
  if (!templateKey) return 'Custom slide';
  return PITCH_DECK_SLIDE_TEMPLATE_CATALOG.find((entry) => entry.key === templateKey)?.label ?? templateKey;
};
