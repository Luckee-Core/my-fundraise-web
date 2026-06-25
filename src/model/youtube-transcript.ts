export type YoutubeTranscriptStatus = 'pending' | 'formatted' | 'extracted';

export type YoutubeTranscript = {
  id: string;
  title: string;
  author: string;
  channelName?: string;
  videoUrl?: string;
  videoDate?: string;
  category?: string;
  tags?: string[];
  rawTranscript: string;
  formattedTranscript?: string;
  notes?: string;
  status: YoutubeTranscriptStatus;
  createdAt: string;
  updatedAt: string;
};
