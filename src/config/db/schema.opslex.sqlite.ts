import { sql } from 'drizzle-orm';
import { index, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';

const now = sql`(cast((julianday('now') - 2440587.5)*86400000 as integer))`;

export const opslexUserProfile = sqliteTable('opslex_user_profile', {
  userId: text('user_id').primaryKey(),
  role: text('role').notNull(),
  directions: text('directions', { mode: 'json' }).notNull(),
  goals: text('goals', { mode: 'json' }).notNull(),
  level: text('level').notNull().default('L1'),
  dailyMinutes: integer('daily_minutes').notNull().default(10),
  timezone: text('timezone').notNull().default('Asia/Shanghai'),
  onboardingCompleted: integer('onboarding_completed', { mode: 'boolean' }).notNull().default(false),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().default(now),
});

export const opslexTerm = sqliteTable('opslex_term', {
  id: text('id').primaryKey(),
  term: text('term').notNull(),
  normalizedTerm: text('normalized_term').notNull(),
  level: text('level').notNull(),
  category: text('category').notNull(),
  content: text('content', { mode: 'json' }).notNull(),
  status: text('status').notNull().default('reviewed'),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().default(now),
}, (table) => [
  uniqueIndex('idx_opslex_term_normalized').on(table.normalizedTerm),
  index('idx_opslex_term_level_status').on(table.level, table.status),
]);

export const opslexLearningPath = sqliteTable('opslex_learning_path', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  startLevel: text('start_level').notNull(),
  stages: text('stages', { mode: 'json' }).notNull(),
  reason: text('reason').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().default(now),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().default(now),
}, (table) => [index('idx_opslex_path_user').on(table.userId)]);

export const opslexLearningEvent = sqliteTable('opslex_learning_event', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  type: text('type').notNull(),
  termId: text('term_id'),
  payload: text('payload', { mode: 'json' }).notNull(),
  occurredAt: integer('occurred_at', { mode: 'timestamp_ms' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().default(now),
}, (table) => [
  index('idx_opslex_event_user_time').on(table.userId, table.occurredAt),
]);

export const opslexUserTermState = sqliteTable('opslex_user_term_state', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  termId: text('term_id').notNull(),
  mastery: text('mastery').notNull().default('learning'),
  intervalDays: integer('interval_days').notNull().default(1),
  nextReviewAt: integer('next_review_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().default(now),
}, (table) => [
  uniqueIndex('idx_opslex_user_term').on(table.userId, table.termId),
  index('idx_opslex_review_due').on(table.userId, table.nextReviewAt),
]);

export const opslexSearchHistory = sqliteTable('opslex_search_history', {
  id: text('id').primaryKey(),
  userId: text('user_id'),
  anonymousId: text('anonymous_id'),
  query: text('query').notNull(),
  matchedTermIds: text('matched_term_ids', { mode: 'json' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().default(now),
}, (table) => [index('idx_opslex_search_user_time').on(table.userId, table.createdAt)]);

export const opslexVocabulary = sqliteTable('opslex_vocabulary', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  termId: text('term_id').notNull(),
  context: text('context').notNull().default(''),
  addedAt: integer('added_at', { mode: 'timestamp_ms' }).notNull().default(now),
}, (table) => [uniqueIndex('idx_opslex_vocabulary_user_term').on(table.userId, table.termId)]);

export const opslexContentFeedback = sqliteTable('opslex_content_feedback', {
  id: text('id').primaryKey(),
  referenceNo: text('reference_no').notNull().unique(),
  userId: text('user_id'),
  contentId: text('content_id').notNull(),
  issueType: text('issue_type').notNull(),
  description: text('description').notNull().default(''),
  status: text('status').notNull().default('open'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().default(now),
});

