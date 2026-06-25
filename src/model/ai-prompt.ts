export type AiPrompt = {
  id: string;
  type: string;
  name: string;
  version: number;
  isActive: boolean;
  content: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

/** `content` shape when `type === knowledge_transcript_chat`. */
export type KnowledgeTranscriptChatPromptContent = {
  personaInstructions?: string;
  taskInstructions?: string;
  responseConstraints?: string;
  tenantDisplayName?: string;
};

export const AI_PROMPT_TYPES = {
  KNOWLEDGE_TRANSCRIPT_CHAT: 'knowledge_transcript_chat',
  CUSTOMER_STUDIO_STRATEGY: 'customer_studio_strategy',
  CUSTOMER_STUDIO_TICKET: 'customer_studio_ticket',
  CUSTOMER_STUDIO_TIME: 'customer_studio_time',
  /** Ticket detail page — coach chat for one ticket (`ticket_studio_*` ledger). */
  TICKET_STUDIO: 'ticket_studio',
  /** Instagram carousel studio — per-slide copy coach. */
  INSTAGRAM_CAROUSEL_SLIDE_STUDIO: 'instagram_carousel_slide_studio',
  /** Pitch Deck Studio — slide coach (`pitch_deck_slide_studio_*` ledger). */
  PITCH_DECK_SLIDE_STUDIO: 'pitch_deck_slide_studio',
  /** User Background Studio — experience coach. */
  USER_BACKGROUND_STUDIO: 'user_background_studio',
  /** Priority Studio — single-thread priorities coach (in-chat context only). */
  PRIORITY_STUDIO_CHAT: 'priority_studio_chat',
} as const;

export const CUSTOMER_STUDIO_AI_PROMPT_TYPES = [
  AI_PROMPT_TYPES.CUSTOMER_STUDIO_STRATEGY,
  AI_PROMPT_TYPES.CUSTOMER_STUDIO_TICKET,
  AI_PROMPT_TYPES.CUSTOMER_STUDIO_TIME,
] as const;

export const isCustomerStudioAiPromptType = (type: string): boolean =>
  (CUSTOMER_STUDIO_AI_PROMPT_TYPES as readonly string[]).includes(type);

/** Prompt types edited as a single `content.systemPrompt` string (settings UI). */
export const STUDIO_SYSTEM_PROMPT_AI_PROMPT_TYPES = [
  ...CUSTOMER_STUDIO_AI_PROMPT_TYPES,
  AI_PROMPT_TYPES.TICKET_STUDIO,
  AI_PROMPT_TYPES.INSTAGRAM_CAROUSEL_SLIDE_STUDIO,
  AI_PROMPT_TYPES.PITCH_DECK_SLIDE_STUDIO,
  AI_PROMPT_TYPES.USER_BACKGROUND_STUDIO,
  AI_PROMPT_TYPES.PRIORITY_STUDIO_CHAT,
] as const;

export const isStudioSystemPromptAiPromptType = (type: string): boolean =>
  (STUDIO_SYSTEM_PROMPT_AI_PROMPT_TYPES as readonly string[]).includes(type);

export const AI_PROMPT_TYPE_LABELS: Record<string, string> = {
  [AI_PROMPT_TYPES.KNOWLEDGE_TRANSCRIPT_CHAT]: 'Knowledge transcript chat',
  [AI_PROMPT_TYPES.CUSTOMER_STUDIO_STRATEGY]: 'Customer studio — Strategy',
  [AI_PROMPT_TYPES.CUSTOMER_STUDIO_TICKET]: 'Customer studio — Tickets',
  [AI_PROMPT_TYPES.CUSTOMER_STUDIO_TIME]: 'Customer studio — Time',
  [AI_PROMPT_TYPES.TICKET_STUDIO]: 'Ticket studio',
  [AI_PROMPT_TYPES.INSTAGRAM_CAROUSEL_SLIDE_STUDIO]: 'Instagram carousel — slide coach',
  [AI_PROMPT_TYPES.PITCH_DECK_SLIDE_STUDIO]: 'Pitch deck — slide coach',
  [AI_PROMPT_TYPES.USER_BACKGROUND_STUDIO]: 'User Background Studio — coach',
  [AI_PROMPT_TYPES.PRIORITY_STUDIO_CHAT]: 'Priority Studio — coach',
};

/** `content` shape for customer studio prompt types. */
export type CustomerStudioAiPromptContent = {
  systemPrompt: string;
};
