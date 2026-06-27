import type { MasteryState } from './types';

const intervals = [0, 1, 3, 7, 14, 30];

export function scheduleNextReview(input: {
  previousState: MasteryState;
  previousIntervalDays: number;
  answerCorrect: boolean;
  selfRating: 'known' | 'fuzzy' | 'unknown';
  reviewedAt: Date;
}) {
  let intervalDays = 1;
  if (input.answerCorrect && input.selfRating === 'known') {
    intervalDays =
      intervals.find((value) => value > input.previousIntervalDays) ?? 30;
  } else if (input.answerCorrect && input.selfRating === 'fuzzy') {
    intervalDays = Math.max(1, input.previousIntervalDays);
  }

  const nextReviewAt = new Date(input.reviewedAt);
  nextReviewAt.setUTCDate(nextReviewAt.getUTCDate() + intervalDays);

  const state: MasteryState =
    intervalDays >= 30
      ? 'mastered'
      : intervalDays >= 7
        ? 'consolidating'
        : 'learning';

  return { intervalDays, nextReviewAt, state };
}

