import type { OpsLexLevel } from '../content/schema';
import type { DailyMinutes, LearningPathInput } from './types';

const levels: OpsLexLevel[] = ['L1', 'L2', 'L3', 'L4', 'L5'];
const levelNames: Record<OpsLexLevel, string> = {
  L1: '基础环境',
  L2: '日常运维',
  L3: '故障排查',
  L4: '云与自动化',
  L5: '技术协作',
};

export function assessLevel(score: number | null): OpsLexLevel {
  if (score === null || score <= 3) return 'L1';
  if (score <= 5) return 'L2';
  if (score <= 7) return 'L3';
  if (score <= 9) return 'L4';
  return 'L5';
}

export function lessonSizeForMinutes(minutes: DailyMinutes) {
  return { 5: 3, 10: 5, 15: 7 }[minutes];
}

export function generateLearningPath(input: LearningPathInput) {
  const directionLabel = input.directions.includes('kubernetes')
    ? 'Kubernetes 与云原生'
    : input.directions.includes('monitoring')
      ? '监控与告警'
      : input.directions.includes('network')
        ? '网络与连接'
        : '综合运维';

  return {
    startLevel: input.assessedLevel,
    dailyNewTerms: lessonSizeForMinutes(input.dailyMinutes),
    reason: `根据 ${input.role} 岗位、${directionLabel}方向和当前 ${input.assessedLevel} 水平生成。`,
    stages: levels.map((level, index) => ({
      level,
      name: levelNames[level],
      status:
        levels.indexOf(input.assessedLevel) > index
          ? ('foundation' as const)
          : index === levels.indexOf(input.assessedLevel)
            ? ('current' as const)
            : ('locked' as const),
      focus: level === 'L4' ? directionLabel : levelNames[level],
      estimatedDays: Math.ceil(50 / lessonSizeForMinutes(input.dailyMinutes)),
    })),
  };
}

