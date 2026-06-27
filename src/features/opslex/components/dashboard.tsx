'use client';

import { ArrowRight, BookOpen, Clock3, Flame, RotateCcw } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { Button } from '@/shared/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card';

import { allTerms } from '../content/terms';
import { useOpsLexProgress } from './progress-provider';

export function Dashboard() {
  const { progress } = useOpsLexProgress();
  const daily = allTerms
    .filter((term) => term.level === progress.level)
    .filter((term) => !progress.learnedTermIds.includes(term.id))
    .slice(0, progress.dailyMinutes === 5 ? 3 : progress.dailyMinutes === 15 ? 7 : 5);

  const stats = [
    { label: '连续学习', value: `${progress.streak} 天`, icon: Flame },
    { label: '今日复习', value: `${progress.vocabulary.length} 词`, icon: RotateCcw },
    { label: '累计学习', value: `${progress.learnedTermIds.length} 词`, icon: BookOpen },
    { label: '学习时长', value: `${progress.totalMinutes} 分钟`, icon: Clock3 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted-foreground text-sm">欢迎回来</p>
        <h1 className="mt-1 text-3xl font-bold">今天继续稳步进阶</h1>
      </div>
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="gap-3 py-4">
            <CardContent className="px-4">
              <stat.icon className="text-primary mb-3 size-5" />
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-muted-foreground text-xs">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardDescription>今日 {progress.dailyMinutes} 分钟课程</CardDescription>
            <CardTitle className="text-2xl">{progress.level} 专业词汇训练</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex flex-wrap gap-2">
              {daily.map((term) => (
                <span key={term.id} className="bg-muted rounded-full px-3 py-1 text-sm">
                  {term.term}
                </span>
              ))}
            </div>
            <Button asChild size="lg">
              <Link href="/learn/lesson/daily">
                开始学习 <ArrowRight />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>快速查词</CardTitle>
            <CardDescription>只返回审核词库中的确定性内容</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full justify-between">
              <Link href="/search">
                搜索术语或英文短句 <ArrowRight />
              </Link>
            </Button>
            <div className="mt-5 space-y-3">
              {['latency', 'failover', 'rollback'].map((term) => (
                <Link
                  key={term}
                  href={`/search?q=${term}`}
                  className="flex items-center justify-between text-sm hover:underline"
                >
                  {term} <ArrowRight className="size-4" />
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

