'use client';

import { Link } from '@/core/i18n/navigation';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';

import { allTerms } from '../content/terms';
import { useOpsLexProgress } from './progress-provider';

export function ReviewPage({ filter = 'due' }: { filter?: 'due' | 'vocabulary' | 'mistakes' | 'mastered' }) {
  const { progress, dispatch } = useOpsLexProgress();
  const ids = filter === 'mastered' ? progress.masteredTermIds : filter === 'mistakes' ? progress.mistakeTermIds : progress.vocabulary.map((item) => item.termId);
  const terms = allTerms.filter((term) => ids.includes(term.id));
  const titles = { due: '今日复习', vocabulary: '生词本', mistakes: '错题本', mastered: '已掌握词汇' };
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">{titles[filter]}</h1><p className="text-muted-foreground mt-2">根据简化间隔重复计划巩固专业词汇。</p></div>
      <div className="flex flex-wrap gap-2">
        <Button asChild variant={filter === 'due' ? 'default' : 'outline'}><Link href="/review">今日复习</Link></Button>
        <Button asChild variant={filter === 'vocabulary' ? 'default' : 'outline'}><Link href="/review/vocabulary">生词本</Link></Button>
        <Button asChild variant={filter === 'mistakes' ? 'default' : 'outline'}><Link href="/review/mistakes">错题本</Link></Button>
        <Button asChild variant={filter === 'mastered' ? 'default' : 'outline'}><Link href="/review/mastered">已掌握</Link></Button>
      </div>
      {terms.length === 0 ? <Card><CardContent className="py-12 text-center"><p className="font-semibold">这里还没有词汇</p><p className="text-muted-foreground mt-2 text-sm">完成课程或在查词页加入生词后会显示在这里。</p></CardContent></Card> :
        <div className="grid gap-3 md:grid-cols-2">{terms.map((term) => <Card key={term.id} className="gap-3 py-4"><CardHeader><CardTitle>{term.term}</CardTitle></CardHeader><CardContent><p className="text-sm">{term.professionalDefinitionZh}</p>{filter === 'vocabulary' && <Button className="mt-4" variant="outline" onClick={() => dispatch({ type: 'remove-vocabulary', termId: term.id })}>移出生词本</Button>}</CardContent></Card>)}</div>}
    </div>
  );
}

