export type TranscriptDataPoint = {
  id: string;
  transcriptId: string;
  content: string;
  tags: string[];
  sourceContext?: string;
  timestamp?: string;
  confidenceScore: number;
  createdAt: string;
  updatedAt: string;
};
