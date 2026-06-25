import type {
  PitchDeckGuidanceEvidence,
  PitchDeckSlideGuidanceHistoryItem,
  PitchDeckSlideGuidanceResult,
  PitchDeckSlideKey,
} from '@/model/pitch-deck';

const createId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const bySlide: Record<PitchDeckSlideKey, { guidance: string; blocks: string[] }> = {
  cover: {
    guidance:
      'Lead with a specific wedge and outcome. Replace vague “platform” language with a concrete ICP + problem pair and one measurable promise.',
    blocks: [
      'Luckee helps first-time solo founders turn strategy into weekly execution with AI-guided planning.',
      'We focus on founders at $0-$10k MRR who need a repeatable operating cadence.',
      'In 30 days, founders leave with a clear GTM plan, weekly priorities, and progress tracking.',
    ],
  },
  problem: {
    guidance:
      'Make the pain quantifiable. Show who is affected, why current alternatives fail, and the cost of inaction in time or revenue.',
    blocks: [
      'Early-stage founders lose 8-12 hours weekly context-switching across tools and advice.',
      'Most “startup advice” is generic and not tied to current business stage constraints.',
      'The result is slower execution velocity and delayed path to product-market fit.',
    ],
  },
  solution: {
    guidance:
      'Describe the solution as a workflow, not just a product category. Pair each key feature with its direct problem inversion.',
    blocks: [
      'Luckee converts fragmented business context into prioritized weekly execution plans.',
      'The assistant continuously uses business facts + transcript insights to keep guidance specific.',
      'Founders get a single workflow for strategy, planning, and accountability.',
    ],
  },
  market: {
    guidance:
      'Present TAM/SAM/SOM with a believable wedge. Keep SOM tied to one acquisition channel and target geography/customer profile.',
    blocks: [
      'TAM: Global early-stage startup enablement software market.',
      'SAM: English-speaking solo and 2-person teams pre-Series A.',
      'SOM: North America founder communities reachable through content + partnerships.',
    ],
  },
  how_it_works: {
    guidance:
      'Use a simple 3-step flow: capture context, generate priorities, execute and learn. Avoid dense technical explanations.',
    blocks: [
      'Step 1: Capture founder context from chats, facts, and prior decisions.',
      'Step 2: Generate weekly priorities and tailored execution prompts.',
      'Step 3: Track progress and adapt guidance based on outcomes.',
    ],
  },
  business_model: {
    guidance:
      'Anchor pricing around founder ROI. Show pricing tiers and expected payback period based on recovered founder time or faster traction.',
    blocks: [
      'Subscription model with monthly and annual plans for founders and small teams.',
      'Upsell path includes higher-touch strategic guidance and reporting.',
      'Payback is justified by recovered founder hours and increased execution velocity.',
    ],
  },
  go_to_market: {
    guidance:
      'Lead with one primary channel and one secondary channel. Define a clear sequence from awareness to activation.',
    blocks: [
      'Primary channel: content-driven acquisition through founder education.',
      'Secondary channel: partnerships with accelerators and founder communities.',
      'Activation is measured by first weekly plan completion and return usage in week 2.',
    ],
  },
  competition: {
    guidance:
      'Position against alternatives founders already use. Contrast on workflow integration and context-specific guidance quality.',
    blocks: [
      'Alternatives include generic chat assistants, templates, and disconnected planning tools.',
      'Luckee differentiates through persistent business context and stage-aware suggestions.',
      'Our moat improves as founder-specific data compounds over time.',
    ],
  },
  team: {
    guidance:
      'Highlight founder-market fit and execution credibility. Keep bios short and focused on why this team can uniquely win.',
    blocks: [
      'Founding team combines startup operations and AI product execution experience.',
      'Team has direct exposure to founder pain through prior advisory and product work.',
      'Current hiring focuses on product engineering and growth experimentation.',
    ],
  },
  traction: {
    guidance:
      'Show 2-3 momentum indicators with clear definitions and date ranges. Avoid vanity metrics without activation/retention context.',
    blocks: [
      'Weekly active founders and plan completion rate trend upward over the last 8 weeks.',
      'Retention improves when founders complete first-week activation milestones.',
      'Top acquisition cohorts come from founder education content and referrals.',
    ],
  },
  ask: {
    guidance:
      'Tie raise amount to specific milestones and timeline. Make use-of-funds concrete by function and expected output.',
    blocks: [
      'We are raising $1.2M to reach repeatable founder activation and retention within 18 months.',
      'Use of funds: product development, growth experiments, and customer success operations.',
      'Milestones: activation >40%, month-3 retention >30%, and predictable channel payback.',
    ],
  },
  back_cover: {
    guidance:
      'End with a concise CTA and clear contact details. Reinforce the core value proposition in one line.',
    blocks: [
      'Thank you for your time and consideration.',
      'We would love to share product demos, cohort metrics, and roadmap details.',
      'Contact: matthew@luckee.ai | luckee.ai',
    ],
  },
};

const getEvidence = (): PitchDeckGuidanceEvidence[] => [
  {
    sourceType: 'transcript_data_point',
    sourceId: createId(),
    content: 'Investors respond better to concrete outcomes than broad product claims.',
    tags: ['messaging', 'investor-psychology'],
    sourceContext: 'Be concrete about what changes for the customer after using your product.',
    confidenceScore: 0.88,
  },
  {
    sourceType: 'pitch_deck_feedback',
    sourceId: createId(),
    content: 'Problem statement lacks measurable severity and target persona specificity.',
    tags: ['problem_statement', 'clarity'],
    feedbackType: 'problem_statement',
    severity: 'major',
    sourceContext: 'The slide says the problem is big, but does not quantify impact.',
    confidenceScore: 0.84,
  },
  {
    sourceType: 'business_fact',
    sourceId: createId(),
    content: 'User segment focus is solo founders in idea-to-early-revenue stage.',
    tags: ['icp', 'segment'],
    sourceContext: 'Current customer profile: solo founders pre-Series A.',
    confidenceScore: 0.92,
  },
];

export const getMockSlideGuidanceResult = (
  slideKey: PitchDeckSlideKey
): PitchDeckSlideGuidanceResult => {
  const selected = bySlide[slideKey] ?? bySlide.cover;
  return {
    exchangeId: createId(),
    slideKey,
    selectedEvidence: getEvidence(),
    draftGuidance: selected.guidance,
    copyBlocks: selected.blocks,
  };
};

export const getMockSlideGuidanceHistoryItem = (
  slideKey: PitchDeckSlideKey
): PitchDeckSlideGuidanceHistoryItem => {
  const result = getMockSlideGuidanceResult(slideKey);
  return {
    exchangeId: result.exchangeId,
    slideKey,
    requestId: createId(),
    responseId: createId(),
    createdAt: new Date().toISOString(),
    model: 'mock-guidance-v1',
    status: 'success',
    guidance: {
      draftGuidance: result.draftGuidance,
      copyBlocks: result.copyBlocks,
    },
    selectedEvidence: result.selectedEvidence,
    errorMessage: null,
  };
};
