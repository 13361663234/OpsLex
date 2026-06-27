import type { OpsLexLevel } from '../content/schema';

export type Role =
  | 'system-ops'
  | 'network-ops'
  | 'cloud-ops'
  | 'SRE'
  | 'DevOps';
export type Direction =
  | 'linux'
  | 'network'
  | 'database'
  | 'cloud'
  | 'docker'
  | 'kubernetes'
  | 'cicd'
  | 'monitoring'
  | 'general';
export type LearningGoal =
  | 'documentation'
  | 'meeting'
  | 'incident'
  | 'interview'
  | 'general';
export type DailyMinutes = 5 | 10 | 15;
export type MasteryState =
  | 'unlearned'
  | 'learning'
  | 'consolidating'
  | 'mastered';

export type LearningPathInput = {
  role: Role;
  directions: Direction[];
  goals: LearningGoal[];
  assessedLevel: OpsLexLevel;
  dailyMinutes: DailyMinutes;
};

