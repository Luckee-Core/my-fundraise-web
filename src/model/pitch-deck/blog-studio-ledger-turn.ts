/** One coach chat turn in slide studio (shared shape with blog studio ledger). */
export type BlogStudioLedgerTurn = {
  exchangeId: string;
  createdAt: string;
  userContent: string;
  assistantContent: string;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  modelUsed: string;
  status: string;
};
