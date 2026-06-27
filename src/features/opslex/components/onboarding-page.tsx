'use client';

import { useState } from 'react';

import { useRouter } from '@/core/i18n/navigation';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Label } from '@/shared/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';

import type { OpsLexLevel } from '../content/schema';
import { useOpsLexProgress } from './progress-provider';

export function OnboardingPage() {
  const router = useRouter();
  const { dispatch } = useOpsLexProgress();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState('SRE');
  const [direction, setDirection] = useState('Kubernetes');
  const [goal, setGoal] = useState('故障沟通');
  const [minutes, setMinutes] = useState<5 | 10 | 15>(10);
  const [level, setLevel] = useState<OpsLexLevel>('L1');
  const steps = [
    { title: '选择职业', value: role, setter: setRole, options: ['系统运维','网络运维','云平台运维','SRE','DevOps'] },
    { title: '技术方向', value: direction, setter: setDirection, options: ['Linux','网络','云计算','Docker','Kubernetes','CI/CD','监控告警','综合'] },
    { title: '学习目标', value: goal, setter: setGoal, options: ['阅读技术文档','会议与汇报','故障沟通','面试准备','综合提升'] },
  ];
  const current = steps[step];
  return (
    <Card className="mx-auto max-w-xl">
      <CardHeader><p className="text-primary text-sm font-semibold">设置 {step + 1}/5</p><CardTitle className="text-2xl">{step < 3 ? current.title : step === 3 ? '每日学习时长' : '当前水平'}</CardTitle></CardHeader>
      <CardContent className="space-y-6">
        {step < 3 && <div className="space-y-2"><Label>{current.title}</Label><Select value={current.value} onValueChange={current.setter}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{current.options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent></Select></div>}
        {step === 3 && <div className="grid grid-cols-3 gap-3">{([5,10,15] as const).map((value) => <Button key={value} variant={minutes === value ? 'default' : 'outline'} onClick={() => setMinutes(value)}>{value} 分钟</Button>)}</div>}
        {step === 4 && <div className="grid grid-cols-5 gap-2">{(['L1','L2','L3','L4','L5'] as const).map((value) => <Button key={value} variant={level === value ? 'default' : 'outline'} onClick={() => setLevel(value)}>{value}</Button>)}</div>}
        <Button className="w-full" size="lg" onClick={() => {
          if (step < 4) setStep(step + 1);
          else {
            dispatch({ type: 'complete-onboarding', level, dailyMinutes: minutes });
            router.push('/app');
          }
        }}>{step < 4 ? '下一步' : '生成学习路径'}</Button>
      </CardContent>
    </Card>
  );
}

