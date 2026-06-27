'use client';

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Volume2 } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Progress } from '@/shared/components/ui/progress';

import { termsByLevel } from '../content/terms';
import { useOpsLexProgress } from './progress-provider';

export function LessonPage() {
  const { progress, dispatch } = useOpsLexProgress();
  const terms = useMemo(() => {
    const size = progress.dailyMinutes === 5 ? 3 : progress.dailyMinutes === 15 ? 7 : 5;
    const unseen = termsByLevel[progress.level].filter((term) => !progress.learnedTermIds.includes(term.id));
    return (unseen.length ? unseen : termsByLevel[progress.level]).slice(0, size);
  }, [progress]);
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const term = terms[index];

  if (finished) return (
    <Card className="mx-auto max-w-xl text-center">
      <CardContent className="py-12">
        <CheckCircle2 className="mx-auto size-14 text-emerald-600" />
        <h1 className="mt-5 text-3xl font-bold">今日课程完成</h1>
        <p className="text-muted-foreground mt-2">学习了 {terms.length} 个专业词汇，获得 {terms.length * 10} XP。</p>
        <Button asChild className="mt-7"><Link href="/app">返回首页</Link></Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="icon"><Link href="/learn"><ArrowLeft /></Link></Button>
        <Progress value={((index + 1) / terms.length) * 100} className="flex-1" />
        <span className="text-muted-foreground text-sm">{index + 1}/{terms.length}</span>
      </div>
      <Card>
        <CardHeader>
          <span className="text-primary text-sm font-semibold">{term.level} · {term.category}</span>
          <div className="flex items-center justify-between">
            <CardTitle className="text-4xl">{term.term}</CardTitle>
            <Button variant="outline" size="icon" onClick={() => window.speechSynthesis?.speak(new SpeechSynthesisUtterance(term.term))}><Volume2 /></Button>
          </div>
          <p className="text-muted-foreground">{term.pronunciation.ipa}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div><h2 className="font-semibold">专业释义</h2><p className="mt-2 text-lg">{term.professionalDefinitionZh}</p></div>
          <div className="bg-muted rounded-xl p-5"><p>{term.example.en}</p><p className="text-muted-foreground mt-2 text-sm">{term.example.zh}</p></div>
          <div><p className="text-sm font-semibold">常见搭配</p><div className="mt-2 flex flex-wrap gap-2">{term.collocations.map((item) => <span className="rounded-full border px-3 py-1 text-sm" key={item}>{item}</span>)}</div></div>
          <Button
            size="lg"
            className="w-full"
            onClick={() => {
              if (index < terms.length - 1) setIndex(index + 1);
              else {
                dispatch({ type: 'complete-lesson', termIds: terms.map((item) => item.id), minutes: progress.dailyMinutes, now: new Date().toISOString() });
                setFinished(true);
              }
            }}
          >{index < terms.length - 1 ? <>下一个 <ArrowRight /></> : <>完成课程 <CheckCircle2 /></>}</Button>
        </CardContent>
      </Card>
    </div>
  );
}

