import assert from 'node:assert/strict';
import test from 'node:test';

import { createInitialProgress, progressReducer } from './progress';

test('adds a term to vocabulary once and schedules its first review', () => {
  const initial = createInitialProgress();
  const first = progressReducer(initial, {
    type: 'add-vocabulary',
    termId: 'l3-latency',
    context: 'High latency was detected.',
    now: '2026-06-27T08:00:00.000Z',
  });
  const duplicate = progressReducer(first, {
    type: 'add-vocabulary',
    termId: 'l3-latency',
    context: 'Duplicate',
    now: '2026-06-27T09:00:00.000Z',
  });

  assert.equal(duplicate.vocabulary.length, 1);
  assert.equal(
    duplicate.vocabulary[0].nextReviewAt,
    '2026-06-28T08:00:00.000Z'
  );
});

test('records lesson completion without losing completed term ids', () => {
  const completed = progressReducer(createInitialProgress(), {
    type: 'complete-lesson',
    termIds: ['l1-host', 'l1-server', 'l1-client'],
    minutes: 5,
    now: '2026-06-27T08:00:00.000Z',
  });

  assert.deepEqual(completed.learnedTermIds, [
    'l1-host',
    'l1-server',
    'l1-client',
  ]);
  assert.equal(completed.totalMinutes, 5);
  assert.equal(completed.xp, 30);
  assert.equal(completed.streak, 1);
});
