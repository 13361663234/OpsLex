'use client';

import {
  createContext,
  type Dispatch,
  type ReactNode,
  useContext,
  useEffect,
  useReducer,
} from 'react';

import {
  createInitialProgress,
  type OpsLexProgress,
  type ProgressAction,
  progressReducer,
} from '../domain/progress';

const STORAGE_KEY = 'opslex-progress-v1';
const ProgressContext = createContext<{
  progress: OpsLexProgress;
  dispatch: Dispatch<ProgressAction>;
} | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, dispatch] = useReducer(
    progressReducer,
    undefined,
    createInitialProgress
  );

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as OpsLexProgress;
      dispatch({
        type: 'complete-onboarding',
        level: parsed.level,
        dailyMinutes: parsed.dailyMinutes,
      });
      if (parsed.learnedTermIds.length) {
        dispatch({
          type: 'complete-lesson',
          termIds: parsed.learnedTermIds,
          minutes: parsed.totalMinutes,
          now: parsed.lastStudyDate
            ? `${parsed.lastStudyDate}T00:00:00.000Z`
            : new Date().toISOString(),
        });
      }
      for (const item of parsed.vocabulary) {
        dispatch({
          type: 'add-vocabulary',
          termId: item.termId,
          context: item.context,
          now: item.addedAt,
        });
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  return (
    <ProgressContext.Provider value={{ progress, dispatch }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useOpsLexProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useOpsLexProgress requires ProgressProvider');
  return value;
}

