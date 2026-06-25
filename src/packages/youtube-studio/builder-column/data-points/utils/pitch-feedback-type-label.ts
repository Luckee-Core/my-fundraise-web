const FEEDBACK_TYPE_LABEL: Record<string, string> = {
  messaging: 'Messaging',
  problem_statement: 'Problem',
  solution_clarity: 'Solution',
  differentiation: 'Differentiation',
  market: 'Market',
  business_model: 'Business model',
  traction: 'Traction',
  go_to_market: 'Go-to-market',
  competition: 'Competition',
  financials: 'Financials',
  ask: 'Ask',
  narrative: 'Narrative',
  slide_design: 'Slide design',
  delivery: 'Delivery',
  team: 'Team',
  product: 'Product',
  design: 'Design',
};

export const getPitchFeedbackTypeLabel = (feedbackType: string): string =>
  FEEDBACK_TYPE_LABEL[feedbackType] ??
  feedbackType.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
