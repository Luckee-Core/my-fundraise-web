export type PitchDeckDataPointSeverity = 'critical' | 'major' | 'minor' | 'opportunity';

export type PitchDeckDataPoint = {
  id: string;
  transcriptId: string;
  content: string;
  feedbackType: string;
  severity: PitchDeckDataPointSeverity;
  recommendation: string;
  tags: string[];
  sourceContext?: string;
  timestamp?: string;
  confidenceScore: number;
  createdAt: string;
  updatedAt: string;
};
