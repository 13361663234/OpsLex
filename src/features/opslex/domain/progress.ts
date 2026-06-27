export type VocabularyItem = {
  termId: string;
  context: string;
  addedAt: string;
  nextReviewAt: string;
};

export type OpsLexProgress = {
  learnedTermIds: string[];
  masteredTermIds: string[];
  mistakeTermIds: string[];
  vocabulary: VocabularyItem[];
  totalMinutes: number;
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  onboardingCompleted: boolean;
  level: 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
  dailyMinutes: 5 | 10 | 15;
};

export type ProgressAction =
  | {
      type: 'add-vocabulary';
      termId: string;
      context: string;
      now: string;
    }
  | {
      type: 'remove-vocabulary';
      termId: string;
    }
  | {
      type: 'complete-lesson';
      termIds: string[];
      minutes: number;
      now: string;
    }
  | {
      type: 'complete-onboarding';
      level: OpsLexProgress['level'];
      dailyMinutes: OpsLexProgress['dailyMinutes'];
    };

export function createInitialProgress(): OpsLexProgress {
  return {
    learnedTermIds: [],
    masteredTermIds: [],
    mistakeTermIds: [],
    vocabulary: [],
    totalMinutes: 0,
    xp: 0,
    streak: 0,
    lastStudyDate: null,
    onboardingCompleted: false,
    level: 'L1',
    dailyMinutes: 10,
  };
}

export function progressReducer(
  state: OpsLexProgress,
  action: ProgressAction
): OpsLexProgress {
  if (action.type === 'add-vocabulary') {
    if (state.vocabulary.some((item) => item.termId === action.termId)) {
      return state;
    }
    const nextReviewAt = new Date(action.now);
    nextReviewAt.setUTCDate(nextReviewAt.getUTCDate() + 1);
    return {
      ...state,
      vocabulary: [
        ...state.vocabulary,
        {
          termId: action.termId,
          context: action.context,
          addedAt: action.now,
          nextReviewAt: nextReviewAt.toISOString(),
        },
      ],
    };
  }
  if (action.type === 'remove-vocabulary') {
    return {
      ...state,
      vocabulary: state.vocabulary.filter(
        (item) => item.termId !== action.termId
      ),
    };
  }
  if (action.type === 'complete-onboarding') {
    return {
      ...state,
      onboardingCompleted: true,
      level: action.level,
      dailyMinutes: action.dailyMinutes,
    };
  }

  const learnedTermIds = Array.from(
    new Set([...state.learnedTermIds, ...action.termIds])
  );
  const date = action.now.slice(0, 10);
  return {
    ...state,
    learnedTermIds,
    totalMinutes: state.totalMinutes + action.minutes,
    xp: state.xp + action.termIds.length * 10,
    streak:
      state.lastStudyDate === date
        ? state.streak
        : Math.max(1, state.streak + 1),
    lastStudyDate: date,
  };
}

