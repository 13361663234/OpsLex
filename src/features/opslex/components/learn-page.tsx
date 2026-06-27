'use client';

import { ArrowRight, CheckCircle2, LockKeyhole } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent } from '@/shared/components/ui/card';

import { generateLearningPath } from '../domain/learning';
import { useOpsLexProgress } from './progress-provider';

export function LearnPage() {
  const { progress } = useOpsLexProgress();
  const path = generateLearningPath({
    role: 'SRE',
    directions: ['kubernetes', 'monitoring'],
    goals: ['incident'],
    assessedLevel: progress.level,
    dailyMinutes: progress.dailyMinutes,
  });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">学习路径</h1>
        <p className="text-muted-foreground mt-2">{path.reason}</p>
      </div>
      <div className="space-y-3">
        {path.stages.map((stage) => (
          <Card key={stage.level} className={stage.status === 'current' ? 'border-primary' : ''}>
            <CardContent className="flex items-center gap-4 py-1">
              <div className="bg-primary/10 text-primary flex size-12 shrink-0 items-center justify-center rounded-xl font-bold">{stage.level}</div>
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold">{stage.name}</h2>
                <p className="text-muted-foreground text-sm">{stage.focus} · 预计 {stage.estimatedDays} 天</p>
              </div>
              {stage.status === 'foundation' ? <CheckCircle2 className="text-emerald-600" /> : stage.status === 'locked' ? <LockKeyhole className="text-muted-foreground" /> : <Button asChild><Link href="/learn/lesson/daily">继续学习 <ArrowRight /></Link></Button>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

