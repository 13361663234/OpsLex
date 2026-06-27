'use client';

import { Link } from '@/core/i18n/navigation';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';

import { useOpsLexProgress } from './progress-provider';

export function ProfilePage() {
  const { progress } = useOpsLexProgress();
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">我的</h1><p className="text-muted-foreground mt-2">学习画像与个人统计</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[['当前等级', progress.level],['累计词汇', `${progress.learnedTermIds.length}`],['学习时长', `${progress.totalMinutes} 分钟`],['经验值', `${progress.xp} XP`]].map(([label,value]) => <Card key={label}><CardContent><p className="text-muted-foreground text-sm">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></CardContent></Card>)}
      </div>
      <Card><CardHeader><CardTitle>学习设置</CardTitle></CardHeader><CardContent className="flex flex-wrap items-center justify-between gap-4"><div><p>每日目标：{progress.dailyMinutes} 分钟</p><p className="text-muted-foreground text-sm">修改设置会更新尚未开始的课程。</p></div><Button asChild variant="outline"><Link href="/onboarding">修改画像</Link></Button></CardContent></Card>
      <Card><CardHeader><CardTitle>内容反馈</CardTitle></CardHeader><CardContent><p className="text-muted-foreground mb-4 text-sm">发现释义、例句或发音问题时，可以提交可定位的反馈编号。</p><Button variant="outline" onClick={() => window.alert(`反馈编号：OPS-${Date.now().toString().slice(-8)}`)}>提交内容纠错</Button></CardContent></Card>
    </div>
  );
}

