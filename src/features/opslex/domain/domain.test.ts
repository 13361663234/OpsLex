import assert from 'node:assert/strict';
import test from 'node:test';

import {
  assessLevel,
  generateLearningPath,
  lessonSizeForMinutes,
} from './learning';
import { scheduleNextReview } from './review';
import { searchTerms } from './search';
import { getOpsLexHomePath } from './routing';

test('maps assessment scores and skipped assessments deterministically', () => {
  assert.equal(assessLevel(null), 'L1');
  assert.equal(assessLevel(2), 'L1');
  assert.equal(assessLevel(5), 'L2');
  assert.equal(assessLevel(7), 'L3');
  assert.equal(assessLevel(9), 'L4');
  assert.equal(assessLevel(12), 'L5');
});

test('uses 3, 5, and 7 new terms for the supported daily durations', () => {
  assert.equal(lessonSizeForMinutes(5), 3);
  assert.equal(lessonSizeForMinutes(10), 5);
  assert.equal(lessonSizeForMinutes(15), 7);
});

test('keeps prerequisite levels while prioritizing the selected direction', () => {
  const path = generateLearningPath({
    role: 'SRE',
    directions: ['kubernetes'],
    goals: ['incident'],
    assessedLevel: 'L3',
    dailyMinutes: 10,
  });

  assert.deepEqual(
    path.stages.map((stage) => stage.level),
    ['L1', 'L2', 'L3', 'L4', 'L5']
  );
  assert.equal(path.startLevel, 'L3');
  assert.match(path.reason, /SRE/);
  assert.match(path.stages[3].focus, /Kubernetes/);
});

test('advances, holds, or resets review intervals from answer and self-rating', () => {
  const reviewedAt = new Date('2026-06-27T08:00:00.000Z');
  assert.equal(
    scheduleNextReview({
      previousState: 'learning',
      previousIntervalDays: 1,
      answerCorrect: true,
      selfRating: 'known',
      reviewedAt,
    }).intervalDays,
    3
  );
  assert.equal(
    scheduleNextReview({
      previousState: 'consolidating',
      previousIntervalDays: 7,
      answerCorrect: true,
      selfRating: 'fuzzy',
      reviewedAt,
    }).intervalDays,
    7
  );
  assert.equal(
    scheduleNextReview({
      previousState: 'mastered',
      previousIntervalDays: 30,
      answerCorrect: false,
      selfRating: 'unknown',
      reviewedAt,
    }).intervalDays,
    1
  );
});

test('searches exact terms before prefixes and detects known terms in sentences', () => {
  assert.equal(searchTerms('latency')[0]?.term, 'latency');
  assert.equal(searchTerms('load')[0]?.term, 'load balancer');

  const sentence = searchTerms(
    'The pod entered failover after a health check failed.'
  );
  assert.ok(sentence.some((result) => result.term === 'pod'));
  assert.ok(sentence.some((result) => result.term === 'failover'));
  assert.ok(sentence.some((result) => result.term === 'health check'));
  assert.deepEqual(searchTerms('completely-unknown-opslex-term'), []);
});

test('routes localized landing pages to the OpsLex dashboard', () => {
  assert.equal(getOpsLexHomePath('zh'), '/zh/app');
  assert.equal(getOpsLexHomePath('en'), '/app');
});
