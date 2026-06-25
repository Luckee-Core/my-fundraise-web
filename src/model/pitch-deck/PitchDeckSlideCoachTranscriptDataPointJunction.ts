/**
 * Junction between a pitch deck and a transcript data point for slide-coach context.
 * `id` is stable per (pitchDeckId, transcriptDataPointId); `position` preserves pick order.
 */
export type PitchDeckSlideCoachTranscriptDataPointJunction = {
  id: string;
  pitchDeckId: string;
  transcriptDataPointId: string;
  position: number;
};
